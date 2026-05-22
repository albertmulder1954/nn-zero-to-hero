"use client";

import { useEffect, useState } from "react";
import { Code2, ExternalLink, GitBranch, CheckCircle, Clock, BookOpen } from "lucide-react";
import { oefeningen } from "@/lib/exercise-data";
import { getProgress, markNotebookDone } from "@/lib/progress";

const moeilijkheidKleur: Record<string, string> = {
  Beginner: "bg-green-100 text-green-700",
  Gemiddeld: "bg-amber-100 text-amber-700",
  Gevorderd: "bg-red-100 text-red-700",
};

export default function OefeningenPagina() {
  const [gedaan, setGedaan] = useState<number[]>([]);

  useEffect(() => {
    const p = getProgress();
    setGedaan(p.completedNotebooks);
  }, []);

  function toggleNotebook(lectureId: number) {
    const isDone = gedaan.includes(lectureId);
    markNotebookDone(lectureId, !isDone);
    setGedaan((prev) =>
      isDone ? prev.filter((id) => id !== lectureId) : [...prev, lectureId]
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-1">
          <Code2 className="w-6 h-6 text-indigo-600" />
          Notebooks & Oefeningen
        </h1>
        <p className="text-slate-500 text-sm">
          {gedaan.length}/{oefeningen.length} notebooks voltooid · Klik op het vinkje om bij te houden
        </p>
      </div>

      {/* Setup instructie */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <h2 className="font-semibold text-amber-900 mb-2 flex items-center gap-2 text-sm">
          <BookOpen className="w-4 h-4" />
          Omgeving instellen
        </h2>
        <div className="space-y-1 text-xs text-amber-800">
          <p><strong>Optie 1 — Google Colab (aanbevolen):</strong> Klik op &quot;Open in Colab&quot; — gratis GPU, niets installeren.</p>
          <p><strong>Optie 2 — Lokaal:</strong> Installeer Python 3.10+, PyTorch, Jupyter:</p>
          <pre className="bg-amber-100 rounded-lg px-3 py-2 mt-1 font-mono text-xs overflow-x-auto">
            pip install torch jupyter matplotlib
          </pre>
        </div>
      </div>

      {/* Voortgangs-balk */}
      <div>
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>Notebooks voltooid</span>
          <span>{gedaan.length}/{oefeningen.length}</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(gedaan.length / oefeningen.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Oefeningen lijst */}
      <div className="space-y-4">
        {oefeningen.map((oef) => {
          const isDone = gedaan.includes(oef.lectureId);
          return (
            <div
              key={oef.lectureId}
              className={`bg-white rounded-xl border-2 transition-all p-5 ${
                isDone ? "border-green-200 bg-green-50/30" : "border-slate-200 hover:border-indigo-200"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Vinkje */}
                <button
                  onClick={() => toggleNotebook(oef.lectureId)}
                  className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    isDone
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-slate-300 hover:border-indigo-400"
                  }`}
                  title={isDone ? "Markeer als niet-voltooid" : "Markeer als voltooid"}
                >
                  {isDone && <CheckCircle className="w-3.5 h-3.5" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                        Lecture {oef.lectureId}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${moeilijkheidKleur[oef.moeilijkheid]}`}>
                        {oef.moeilijkheid}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        {oef.geschattetijd}
                      </span>
                    </div>
                  </div>

                  <h3 className={`font-bold text-sm mb-1 ${isDone ? "text-green-700 line-through" : "text-slate-900"}`}>
                    {oef.titel}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">
                    {oef.beschrijving}
                  </p>

                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={oef.notebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-indigo-300 rounded-lg text-xs text-slate-600 hover:text-indigo-700 transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                    <a
                      href={oef.colabUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 rounded-lg text-xs text-white font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open in Colab
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
