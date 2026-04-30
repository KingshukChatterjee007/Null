'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import EditorPanel from '@/components/layout/EditorPanel';
import CommandPalette from '@/components/ui/CommandPalette';
import { getAllNotes, createNote, updateNote, deleteNote } from '@/lib/db/notes';

export default function WorkspacePage() {
  const [notes, setNotes] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [isHudMode, setIsHudMode] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCmdKOpen, setIsCmdKOpen] = useState(false);

  // Load notes initially
  useEffect(() => {
    const loadNotes = async () => {
      const storedNotes = await getAllNotes();
      // Sort notes by updated date (latest first)
      const sortedNotes = storedNotes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      setNotes(sortedNotes);
      if (sortedNotes.length > 0) {
        setActiveNote(sortedNotes[0]);
      }
    };
    loadNotes();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+Shift+H → toggle HUD
      if (e.ctrlKey && e.shiftKey && e.key === 'H') {
        e.preventDefault();
        setIsHudMode(prev => !prev);
      }
      // Ctrl+B → toggle sidebar
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        setIsSidebarOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNoteSelect = useCallback((id) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      setActiveNote(note);
    }
  }, [notes]);

  const handleContentChange = useCallback(async (updatedNote) => {
    setActiveNote(updatedNote);
    setNotes(prev => prev.map(n => n.id === updatedNote.id ? updatedNote : n));
    
    // Save to IndexedDB
    setIsSyncing(true);
    await updateNote(updatedNote.id, { title: updatedNote.title, content: updatedNote.content });
    setIsSyncing(false);
  }, []);

  const handleCreateNote = useCallback(async () => {
    setIsSyncing(true);
    const newNote = await createNote({ title: '', content: '' });
    setNotes(prev => [newNote, ...prev]);
    setActiveNote(newNote);
    setIsSyncing(false);
  }, []);

  const handleDeleteNote = useCallback(async (id) => {
    setIsSyncing(true);
    await deleteNote(id);
    setNotes(prev => {
      const updatedNotes = prev.filter(n => n.id !== id);
      // If we deleted the active note, switch to the first available one
      if (activeNote?.id === id) {
        setActiveNote(updatedNotes.length > 0 ? updatedNotes[0] : null);
      }
      return updatedNotes;
    });
    setIsSyncing(false);
  }, [activeNote]);

  const toggleHudMode = useCallback(() => {
    setIsHudMode(prev => !prev);
    if (!isHudMode) {
      setIsSidebarOpen(false);
    }
  }, [isHudMode]);

  return (
    <div className={`
      flex h-screen w-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]
      ${isHudMode ? 'bg-black/90' : 'bg-[var(--color-surface-0)]'}
    `}>
      {/* Ambient background glow for HUD mode */}
      {isHudMode && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/[0.04] blur-[150px] rounded-full" />
        </div>
      )}

      {/* Sidebar */}
      <Sidebar
        notes={notes}
        activeNoteId={activeNote?.id}
        onNoteSelect={handleNoteSelect}
        onCreateNote={handleCreateNote}
        onDeleteNote={handleDeleteNote}
        onCreateFolder={() => {}}
        isCollapsed={!isSidebarOpen}
        onToggleCollapse={() => setIsSidebarOpen(prev => !prev)}
      />

      {/* Editor */}
      <EditorPanel
        activeNote={activeNote}
        isSyncing={isSyncing}
        isHudMode={isHudMode}
        onToggleHud={toggleHudMode}
        onContentChange={handleContentChange}
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        isSidebarOpen={isSidebarOpen}
        onCreateNote={handleCreateNote}
      />
      
      <CommandPalette 
        isOpen={isCmdKOpen} 
        setIsOpen={setIsCmdKOpen}
        notes={notes}
        onCreateNote={handleCreateNote}
        onNoteSelect={handleNoteSelect}
      />
    </div>
  );
}
