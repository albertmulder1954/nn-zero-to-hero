"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CodeSnippet({
  titel,
  code,
  uitleg,
  taal = "python",
}: {
  titel: string;
  code: string;
  uitleg: string;
  taal?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-slate-300 text-xs font-mono ml-1">{titel}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-500 text-xs font-mono">{taal}</span>
          <button
            onClick={handleCopy}
            className="p-1 rounded text-slate-400 hover:text-slate-200 transition-colors"
            title="Kopieer code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Code */}
      <div className="bg-slate-900 overflow-x-auto">
        <pre className="p-4 text-sm text-slate-100 font-mono leading-relaxed whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>

      {/* Uitleg */}
      {uitleg && (
        <div className="px-4 py-3 bg-indigo-50 border-t border-indigo-100">
          <p className="text-xs text-indigo-800 leading-relaxed">{uitleg}</p>
        </div>
      )}
    </div>
  );
}
