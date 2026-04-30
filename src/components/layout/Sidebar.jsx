'use client';

import React from 'react';
import {
  FileText,
  Search,
  PanelLeftClose,
  Clock,
  Star,
  Trash2,
  Plus
} from 'lucide-react';

export default function Sidebar({
  notes = [],
  activeNoteId,
  onNoteSelect,
  onCreateNote,
  onDeleteNote,
  isCollapsed,
  onToggleCollapse
}) {
  return (
    <aside
      className={`
        h-screen bg-[#202020] text-[#D4D4D4] border-r border-[#333333] flex flex-col transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex-shrink-0
        ${isCollapsed ? 'w-0 opacity-0 overflow-hidden border-none' : 'w-[250px]'}
      `}
    >
      {/* ─── Workspace Header ─── */}
      <div className="h-[44px] flex items-center justify-between mt-1 cursor-pointer hover:bg-white/5 transition-colors" style={{ padding: '0 12px' }}>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-[20px] h-[20px] rounded-[4px] bg-white text-black flex items-center justify-center flex-shrink-0">
            <span className="text-[11px] font-bold leading-none">N</span>
          </div>
          <span className="text-[13px] font-medium text-[#EEEEEE] truncate">Null Workspace</span>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleCollapse(); }}
          className="p-1 hover:bg-white/10 rounded-[4px] transition-colors text-[#8B8B8B] hover:text-[#EEEEEE]"
          title="Close Sidebar"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      {/* ─── Search Bar ─── */}
      <div className="mt-4 mb-2" style={{ padding: '0 12px' }}>
        <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-[6px] hover:bg-white/5 transition-colors group">
          <Search className="w-4 h-4 text-[#8B8B8B] group-hover:text-[#EEEEEE] transition-colors" />
          <span className="text-[13px] text-[#8B8B8B] group-hover:text-[#EEEEEE] transition-colors">Search...</span>
        </button>
      </div>

      {/* ─── Quick Links ─── */}
      <div className="space-y-[2px] mb-4" style={{ padding: '0 12px' }}>
        <button className="w-full flex items-center gap-2 py-1 rounded-[6px] hover:bg-white/5 transition-colors group" style={{ paddingLeft: '8px', paddingRight: '8px' }}>
          <Clock className="w-4 h-4 text-[#8B8B8B] group-hover:text-[#EEEEEE] transition-colors" />
          <span className="text-[13px] text-[#EEEEEE]">Recent</span>
        </button>
        <button className="w-full flex items-center gap-2 py-1 rounded-[6px] hover:bg-white/5 transition-colors group" style={{ paddingLeft: '8px', paddingRight: '8px' }}>
          <Star className="w-4 h-4 text-[#8B8B8B] group-hover:text-[#EEEEEE] transition-colors" />
          <span className="text-[13px] text-[#EEEEEE]">Favorites</span>
        </button>
        <button className="w-full flex items-center gap-2 py-1 rounded-[6px] hover:bg-white/5 transition-colors group" style={{ paddingLeft: '8px', paddingRight: '8px' }}>
          <Trash2 className="w-4 h-4 text-[#8B8B8B] group-hover:text-[#EEEEEE] transition-colors" />
          <span className="text-[13px] text-[#EEEEEE]">Trash</span>
        </button>
      </div>

      {/* ─── Vault Section ─── */}
      <div className="flex-1 overflow-y-auto pb-4" style={{ padding: '0 12px' }}>
        <div className="flex items-center justify-between mb-1 group" style={{ paddingLeft: '8px', paddingRight: '8px' }}>
          <span className="text-[11px] font-semibold text-[#8B8B8B]">Vault</span>
          <button
            onClick={onCreateNote}
            className="p-[2px] opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded-[4px] transition-all text-[#8B8B8B] hover:text-[#EEEEEE]"
            title="New Note"
          >
            <Plus className="w-[14px] h-[14px]" />
          </button>
        </div>

        <div className="space-y-[2px]">
          {notes.map(note => (
            <div
              key={note.id}
              onClick={() => onNoteSelect(note.id)}
              className={`
                w-full flex items-center gap-2 py-1 rounded-[6px] cursor-pointer group transition-colors
                ${activeNoteId === note.id ? 'bg-white/10 text-white' : 'hover:bg-white/5'}
              `}
              style={{ paddingLeft: '8px', paddingRight: '8px' }}
            >
              <FileText className={`w-4 h-4 flex-shrink-0 ${activeNoteId === note.id ? 'text-white' : 'text-[#8B8B8B]'}`} />
              <span className={`text-[13px] truncate flex-1 ${activeNoteId === note.id ? 'font-medium' : ''}`}>
                {note.title || 'Untitled'}
              </span>
              <button
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#333333] rounded-[4px] text-[#8B8B8B] hover:text-red-400 transition-all flex-shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteNote(note.id);
                }}
                title="Delete note"
              >
                <Trash2 className="w-[14px] h-[14px]" />
              </button>
            </div>
          ))}

          {notes.length === 0 && (
            <div className="px-2 py-3 text-[12px] text-[#8B8B8B] italic">
              No notes created yet.
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
