'use client';
import React, { useEffect } from 'react';
import { Command } from 'cmdk';
import { FileText, Plus, Search } from 'lucide-react';

export default function CommandPalette({ isOpen, setIsOpen, notes, onCreateNote, onNoteSelect }) {
  
  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [setIsOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh]">
      <style>{`
        /* CMDK default nested selections fix */
        [cmdk-item][data-selected="true"] {
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
        }
      `}</style>
      <Command 
        className="w-[90vw] max-w-xl bg-[#1A1A1A] rounded-xl shadow-2xl border border-white/10 overflow-hidden font-sans flex flex-col"
        onClick={(e) => e.stopPropagation()}
        loop
      >
        <div className="flex items-center px-4 border-b border-white/10">
          <Search className="w-4 h-4 text-neutral-500 mr-2" />
          <Command.Input 
            autoFocus
            placeholder="Type a command or search notes..." 
            className="w-full bg-transparent text-white border-none focus:outline-none py-4 text-[14px]"
          />
          <button onClick={() => setIsOpen(false)} className="text-[10px] bg-white/10 text-neutral-400 px-1.5 py-0.5 rounded font-bold hover:bg-white/20 transition-colors ml-2">ESC</button>
        </div>

        <Command.List className="max-h-[350px] overflow-y-auto p-2 outline-none">
          <Command.Empty className="py-6 text-center text-sm text-neutral-500">No results found.</Command.Empty>

          <Command.Group heading="ACTIONS" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:text-neutral-500 [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:mb-1">
            <Command.Item 
              onSelect={() => { onCreateNote(); setIsOpen(false); }}
              className="flex items-center gap-2 px-3 py-2 text-[14px] text-neutral-300 rounded-[6px] cursor-pointer transition-colors outline-none"
            >
              <Plus className="w-4 h-4 text-indigo-400" />
              Create new note
            </Command.Item>
          </Command.Group>

          <Command.Group heading="YOUR NOTES" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:text-neutral-500 [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:mt-2 [&_[cmdk-group-heading]]:mb-1">
            {notes.map(note => (
              <Command.Item 
                key={note.id}
                value={note.title || 'Untitled'}
                onSelect={() => { onNoteSelect(note.id); setIsOpen(false); }}
                className="flex items-center gap-2 px-3 py-2 text-[14px] text-neutral-300 rounded-[6px] cursor-pointer transition-colors outline-none"
              >
                <FileText className="w-4 h-4 text-neutral-500" />
                {note.title || 'Untitled'}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
      
      {/* Click outside to close (placed before z-10 index to remain under Command palette) */}
      <div className="absolute inset-0 z-[-1]" onClick={() => setIsOpen(false)} />
    </div>
  );
}
