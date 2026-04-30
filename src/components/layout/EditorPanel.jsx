'use client';

import React from 'react';
import TopBar from './TopBar';
import TipTapEditor from '../editor/TipTapEditor';
import { FileText, Plus, Terminal, BookOpen } from 'lucide-react';

export default function EditorPanel({
  activeNote,
  isSyncing,
  isHudMode,
  onToggleHud,
  onContentChange,
  onToggleSidebar,
  isSidebarOpen,
  onCreateNote
}) {
  if (!activeNote) {
    return (
      <div className="flex-1 flex flex-col bg-[var(--color-surface-0)]">
        <TopBar
          title=""
          isSyncing={false}
          isHudMode={isHudMode}
          onToggleHud={onToggleHud}
          onToggleSidebar={onToggleSidebar}
          isSidebarOpen={isSidebarOpen}
        />
        {/* Empty State */}
        <div className="flex-1 flex items-center justify-center animate-fade-in">
          <div className="text-center max-w-md">
            {/* Logo mark */}
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/10 border border-indigo-500/10 flex items-center justify-center mb-6">
              <span className="text-3xl font-bold bg-gradient-to-br from-indigo-400 to-violet-400 bg-clip-text text-transparent select-none">Ø</span>
            </div>
            <h3 className="text-lg font-semibold text-zinc-300 mb-2 tracking-tight">Welcome to Null</h3>
            <p className="text-[13px] text-zinc-600 leading-relaxed mb-8">
              Your local-first developer workspace for notes, docs, and code.
            </p>

            {/* Quick actions */}
            <div className="flex flex-col gap-2 max-w-[240px] mx-auto">
              <button
                onClick={onCreateNote}
                className="flex items-center gap-3 px-4 py-3 bg-indigo-500/10 hover:bg-indigo-500/15 border border-indigo-500/10 rounded-xl transition-all group text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
                  <Plus className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <span className="text-[13px] font-medium text-indigo-300 block">New Note</span>
                  <span className="text-[11px] text-zinc-600">Start documenting</span>
                </div>
              </button>

              <button className="flex items-center gap-3 px-4 py-3 bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.04] rounded-xl transition-all group text-left">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-zinc-400" />
                </div>
                <div>
                  <span className="text-[13px] font-medium text-zinc-300 block">Code Snippet</span>
                  <span className="text-[11px] text-zinc-600">Save code blocks</span>
                </div>
              </button>

              <button className="flex items-center gap-3 px-4 py-3 bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.04] rounded-xl transition-all group text-left">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-zinc-400" />
                </div>
                <div>
                  <span className="text-[13px] font-medium text-zinc-300 block">Documentation</span>
                  <span className="text-[11px] text-zinc-600">Write project docs</span>
                </div>
              </button>
            </div>

            {/* Keyboard shortcuts hint */}
            <div className="mt-8 flex items-center justify-center gap-4 text-[10px] text-zinc-700">
              <span><kbd className="px-1.5 py-0.5 bg-white/[0.04] border border-white/[0.06] rounded text-zinc-500 font-mono">Ctrl+N</kbd> New note</span>
              <span><kbd className="px-1.5 py-0.5 bg-white/[0.04] border border-white/[0.06] rounded text-zinc-500 font-mono">Ctrl+/</kbd> Commands</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[var(--color-surface-0)] overflow-hidden">
      <TopBar
        title={activeNote.title}
        isSyncing={isSyncing}
        isHudMode={isHudMode}
        onToggleHud={onToggleHud}
        onToggleSidebar={onToggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div 
          className="mx-auto min-h-full animate-fade-in"
          style={{ maxWidth: '900px', padding: '80px 80px 200px 80px' }}
        >
          {/* Note Title */}
          <div style={{ paddingBottom: '8px' }}>
            <input
              type="text"
              value={activeNote.title}
              onChange={(e) => onContentChange({ ...activeNote, title: e.target.value })}
              className="w-full bg-transparent text-[40px] font-bold text-zinc-100 placeholder:text-zinc-700 focus:outline-none tracking-tight leading-tight"
              placeholder="Untitled"
            />
            {/* Meta row */}
            <div className="flex items-center gap-3 mt-4 mb-8">
              <span className="text-[11px] text-zinc-600 font-medium">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-800" />
              <span className="text-[11px] text-zinc-600 font-medium">
                {activeNote.content ? Math.max(1, Math.round(activeNote.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200)) : 0} min read
              </span>
            </div>
          </div>

          {/* Editor Body */}
          <TipTapEditor
            content={activeNote.content}
            onChange={(html) => onContentChange({ ...activeNote, content: html })}
          />

          {/* Bottom padding for comfortable scroll */}
          <div className="h-48" />
        </div>
      </main>
    </div>
  );
}
