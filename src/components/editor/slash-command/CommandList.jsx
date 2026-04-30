'use client';

import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

export const CommandList = forwardRef((props, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = index => {
    const item = props.items[index];
    if (item) {
      props.command(item);
    }
  };

  const upHandler = () => {
    setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % props.items.length);
  };

  const enterHandler = () => {
    selectItem(selectedIndex);
  };

  useEffect(() => setSelectedIndex(0), [props.items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }) => {
      if (event.key === 'ArrowUp') {
        upHandler();
        return true;
      }
      if (event.key === 'ArrowDown') {
        downHandler();
        return true;
      }
      if (event.key === 'Enter') {
        enterHandler();
        return true;
      }
      return false;
    },
  }));

  return (
    <div className="bg-[#1A1A1A] border border-white/10 rounded-xl shadow-2xl p-1.5 overflow-hidden font-sans min-w-[220px]">
      <div className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-2 px-2 mt-1">Basic Blocks</div>
      {props.items.length ? (
        props.items.map((item, index) => (
          <button
            className={`
              flex items-center gap-3 w-full text-left px-3 py-2 rounded-[6px] text-sm transition-colors
              ${index === selectedIndex ? 'bg-[#2A2A2A] text-white' : 'text-neutral-300 hover:bg-white/5'}
            `}
            key={index}
            onClick={() => selectItem(index)}
          >
            {item.icon && <div className="w-6 h-6 flex items-center justify-center bg-white/5 rounded"><item.icon className="w-3.5 h-3.5 text-neutral-400" /></div>}
            {item.title}
          </button>
        ))
      ) : (
        <div className="text-xs text-neutral-500 px-3 py-2">No matches</div>
      )}
    </div>
  );
});

CommandList.displayName = 'CommandList';
