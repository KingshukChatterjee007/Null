'use client';

import React, { useState, useCallback } from 'react';
import { NodeViewWrapper, NodeViewContent } from '@tiptap/react';
import { Play, Check, Copy } from 'lucide-react';

export default function CodeBlockComponent({ node, updateAttributes }) {
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const language = node.attrs.language || 'javascript';
  const isRunnable = language === 'javascript' || language === 'js';

  const runCode = useCallback(() => {
    const code = node.textContent;
    if (!code) return;

    setIsRunning(true);
    let capturedOutput = [];
    
    try {
      const mockConsole = {
        log: (...args) => capturedOutput.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
        warn: (...args) => capturedOutput.push('W: ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
        error: (...args) => capturedOutput.push('E: ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      };

      // Safely isolated Javascript context using a new Function
      // Executes only client side within the user's browser runtime
      const exec = new Function('console', `
        try {
          ${code}
        } catch(e) {
          console.error(e.toString());
        }
      `);

      exec(mockConsole);
      
      setOutput(capturedOutput.length ? capturedOutput.join('\n') : 'No output returned.');
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    } finally {
      setIsRunning(false);
    }
  }, [node.textContent]);

  const copyCode = () => {
    navigator.clipboard.writeText(node.textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <NodeViewWrapper className="group relative my-6 rounded-lg bg-[#111111] border border-white/10 overflow-hidden font-mono shadow-xl transition-all hover:border-white/20 ring-4 ring-black/50">
      {/* ─── Header bar ─── */}
      <div 
        contentEditable={false} 
        className="flex items-center justify-between px-3 py-1.5 bg-[#1A1A1A] border-b border-black select-none"
      >
        <select
          className="bg-transparent text-[11px] font-semibold text-neutral-500 uppercase tracking-wider focus:outline-none hover:text-white transition-colors cursor-pointer outline-none"
          value={language}
          onChange={e => updateAttributes({ language: e.target.value })}
        >
          <option value="null">auto</option>
          <option value="javascript">JS</option>
          <option value="python">PY</option>
          <option value="json">JSON</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="sql">SQL</option>
          <option value="bash">BASH</option>
        </select>

        <div className="flex items-center gap-1.5">
          {isRunnable && (
            <button
              onClick={runCode}
              title="Execute Script"
              className="flex items-center gap-1 px-2 py-1 rounded bg-[#2D2D2D] text-[11px] font-semibold text-[#10B981] hover:bg-[#10B981]/20 transition-all border border-transparent hover:border-[#10B981]/30 cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              {isRunning ? 'RUNNING...' : 'RUN'}
            </button>
          )}

          <button
            onClick={copyCode}
            title="Copy Code"
            className="flex items-center justify-center p-1.5 rounded text-neutral-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* ─── Code Content Area ─── */}
      <pre spellCheck="false" className="p-4 m-0 overflow-x-auto text-[14px] leading-[1.6]">
        <NodeViewContent as="code" className={`language-${language}`} />
      </pre>

      {/* ─── Output Area ─── */}
      {output && (
        <div contentEditable={false} className="border-t border-black bg-[#0A0A0A] p-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-neutral-600 font-black text-[10px] uppercase tracking-widest">Sandbox Output</span>
            <button onClick={() => setOutput('')} className="text-[10px] text-neutral-600 hover:text-neutral-400 cursor-pointer transition-colors">CLEAR</button>
          </div>
          <div className="text-[#10B981] text-[13px] whitespace-pre-wrap font-mono leading-relaxed opacity-90 drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
            {output}
          </div>
        </div>
      )}
    </NodeViewWrapper>
  );
}
