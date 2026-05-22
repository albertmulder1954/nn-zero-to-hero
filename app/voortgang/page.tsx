"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  CheckCircle,
  XCircle,
  Trophy,
  RotateCcw,
  BookOpen,
  Star,
} from "lucide-react";
import { lectures, lectureKleur } from "@/lib/lecture-data";
import { getProgress, resetProgress } from "@/lib/progress";
import ProgressBar from "@/components/ProgressBar";

interface VoortgangData {
  completedLectures: number[];
  quizScores: Record<number, number>;
  completedNotebooks: number[];
}

export default function VoortgangPagina() {
  const [data, setData] = useState<VoortgangData>({
    completedLectures: [],
    quizScores: {},
    completedNotebooks: [],
  });

  useEffect(() => {
    const p = getProgress();
    setData({
      completedLectures: p.completedLectures,
      quizScores: p.quizScores,
      completedNotebooks: p.completedNotebooks,
    });
  }, []);

  function handleReset() {
    if (confirm("Weet je zeker dat je alle voortgang wilt wissen? Dit kan niet ongedaan worden gemaakt.")) {
      resetProgress();
      setData({ completedLectures: [], quizScores: {}, completedNotebooks: [] });
    }
  }

  const totaalQuizPunten = Object.values(data.quizScores).reduce((a, b) => a + b, 0);
  const maxQuizPunten = lectures.length * 5;
  const quizGemiddelde =
    Object.keys(data.quizScores).length > 0
      ? Math.round((totaalQuizPunten / (Object.keys(data.quizScores).length * 5)) * 100)
      : 0;

  const alleVoltooid = data.completedLectures.length === lectures.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-1">
            <TrendingUp className="w-6 h-6 text-indigo-600" />
            Voortgang
          </h1>
          <p className="text-slate-500 text-sm">
            Jouw leertraject door Neural Networks: Zero to Hero
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500 hover:border-red-200 hover:text-red-600 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Voortgang resetten
        </button>
      </div>

      {/* Certificaat — alleen als alles voltooid */}
      {alleVoltooid && (
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-300 rounded-2xl p-6 text-center">
          <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-amber-900 mb-1">Cursus Voltooid!</h2>
          <p className="text-amber-700 text-sm mb-3">
            Je hebt alle 8 lectures van Neural Networks: Zero to Hero afgerond.
            Je begrijpt nu hoe neural networks van de grond af werken — van backpropagation tot GPT-transformers.
          </p>
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
            ))}
          </div>
        </div>
      )}

      {/* Voortgangsbalken */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <h2 className="font-bold text-slate-900 text-sm">Overzicht</h2>
        <ProgressBar
          value={data.completedLectures.length}
          max={lectures.length}
          label="Lectures voltooid"
        />
        <ProgressBar
          value={totaalQuizPunten}
          max={maxQuizPunten}
          label="Quiz punten"
          kleur="amber"
        />
        <ProgressBar
          value={data.completedNotebooks.length}
          max={lectures.length}
          label="Notebooks afgevinkt"
          kleur="green"
        />
      </div>

      {/* Statistieken grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            waarde: `${data.completedLectures.length}/${lectures.length}`,
            label: "Lectures voltooid",
            kleur: "bg-indigo-50 text-indigo-700",
          },
          {
            waarde: `${totaalQuizPunten}/${maxQuizPunten}`,
            label: "Quiz punten totaal",
            kleur: "bg-amber-50 text-amber-700",
          },
          {
            waarde: `${quizGemiddelde}%`,
            label: "Quiz gemiddelde",
            kleur: "bg-green-50 text-green-700",
          },
          {
            waarde: `${data.completedNotebooks.length}/${lectures.length}`,
            label: "Notebooks gedaan",
            kleur: "bg-violet-50 text-violet-700",
          },
        ].map((stat, i) => (
          <div key={i} className={`${stat.kleur} rounded-xl p-4`}>
            <div className="text-2xl font-bold mb-1">{stat.waarde}</div>
            <div className="text-xs opacity-75">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Per-lecture tabel */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-500" />
            Per lecture
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {lectures.map((lecture) => {
            const isDone = data.completedLectures.includes(lecture.id);
            const score = data.quizScores[lecture.id];
            const notebookDone = data.completedNotebooks.includes(lecture.id);
            const kl = lectureKleur[lecture.kleur];

            return (
              <div key={lecture.id} className="px-5 py-3 flex items-center gap-4">
                {/* Nummer */}
                <span
                  className={`w-7 h-7 rounded-full ${kl.badge} text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}
                >
                  {lecture.id}
                </span>

                {/* Titel */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{lecture.titel}</p>
                </div>

                {/* Quiz score */}
                <div className="flex items-center gap-1 text-xs text-slate-500 flex-shrink-0">
                  {score !== undefined ? (
                    <span
                      className={`font-semibold ${score >= 3 ? "text-green-600" : "text-amber-600"}`}
                    >
                      {score}/5
                    </span>
                  ) : (
                    <span className="text-slate-300">—/5</span>
                  )}
                </div>

                {/* Notebook vinkje */}
                <div className="flex-shrink-0">
                  {notebookDone ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-slate-200" />
                  )}
                </div>

                {/* Link */}
                <Link
                  href={`/lecture/${lecture.id}`}
                  className={`flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-lg ${kl.bg} ${kl.text} hover:opacity-80 transition-opacity`}
                >
                  {isDone ? "Herhalen" : "Start"}
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legenda */}
      <div className="flex gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5 text-green-500" />
          Notebook afgevinkt
        </span>
        <span className="flex items-center gap-1">
          <XCircle className="w-3.5 h-3.5 text-slate-200" />
          Notebook nog open
        </span>
        <span className="text-slate-400">Quiz: score/5 (≥3 = geslaagd)</span>
      </div>
    </div>
  );
}
