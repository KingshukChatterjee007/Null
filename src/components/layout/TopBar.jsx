'use client';

import React from 'react';
import {
  PanelLeft,
  Cloud,
  Eye,
  EyeOff,
  Share2,
  MoreHorizontal,
  Sparkles
} from 'lucide-react';

export default function TopBar({ title, isSyncing, isHudMode, onToggleHud, onToggleSidebar, isSidebarOpen }) {
  return (
    <header 
      className="h-[44px] flex items-center justify-between sticky top-0 z-10 bg-[var(--color-surface-0)]"
      style={{ padding: '0 24px' }}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Sidebar toggle (visible when sidebar is collapsed) */}
        {!isSidebarOpen && (
          <button
            onClick={onToggleSidebar}
            className="p-1.5 hover:bg-white/[0.06] rounded-md transition-colors text-zinc-500 hover:text-zinc-300"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
        )}

        {/* Breadcrumb-style title */}
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[14px] text-neutral-500 font-medium">Vault</span>
          <span className="text-[14px] text-neutral-600">/</span>
          <span className="text-[14px] text-neutral-300 font-medium truncate max-w-[240px]">
            {title || 'Untitled'}
          </span>
        </div>

        {/* Sync indicator */}
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full transition-all ${isSyncing ? 'bg-indigo-500/10' : 'bg-transparent'}`}>
          <div className={`w-1.5 h-1.5 rounded-full transition-colors ${isSyncing ? 'bg-indigo-400 animate-pulse-soft' : 'bg-emerald-500'}`} />
          <span className="text-[10px] font-medium text-zinc-600 uppercase tracking-wider">
            {isSyncing ? 'Saving…' : 'Saved'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {/* HUD Mode Toggle */}
        <button
          onClick={onToggleHud}
          className={`
            flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all
            ${isHudMode
              ? 'bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/20'
              : 'hover:bg-white/[0.06] text-zinc-500 hover:text-zinc-300'
            }
          `}
          title="Toggle HUD Mode (Ctrl+Shift+H)"
        >
          {isHudMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">Focus</span>
        </button>

        <div className="w-px h-4 bg-white/[0.06] mx-1" />

        <button className="p-1.5 hover:bg-white/[0.06] rounded-md transition-colors text-zinc-500 hover:text-zinc-300">
          <Share2 className="w-3.5 h-3.5" />
        </button>

        <button className="p-1.5 hover:bg-white/[0.06] rounded-md transition-colors text-zinc-500 hover:text-zinc-300">
          <MoreHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
