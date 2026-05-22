"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Brain,
  Play,
  CheckCircle,
  Lock,
  ChevronRight,
  Video,
  BookOpen,
  Trophy,
  Zap,
} from "lucide-react";
import { lectures, niveauKleur, lectureKleur } from "@/lib/lecture-data";
import { getProgress } from "@/lib/progress";
import ProgressBar from "@/components/ProgressBar";

const niveauIcoon: Record<string, string> = {
  Beginner: "🟢",
  Gemiddeld: "🟡",
  Gevorderd: "🔴",
};

export default function Dashboard() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [quizScores, setQuizScores] = useState<Record<number, number>>({});
  const [lastVisited, setLastVisited] = useState<number | null>(null);

  useEffect(() => {
    const p = getProgress();
    setCompleted(p.completedLectures);
    setQuizScores(p.quizScores);
    setLastVisited(p.lastVisited);
  }, []);

  const totaalQuizPunten = Object.values(quizScores).reduce((a, b) => a + b, 0);
  const maxQuizPunten = lectures.length * 5;

  function isUnlocked(lecture: (typeof lectures)[0]): boolean {
    return lecture.prereqs.every((id) => completed.includes(id));
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-7 h-7 text-indigo-200" />
            <span className="text-indigo-200 text-sm font-medium">
              Gebaseerd op Karpathy&apos;s cursus
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">
            Neural Networks: Zero to Hero
          </h1>
          <p className="text-indigo-200 text-sm md:text-base max-w-2xl leading-relaxed mb-5">
            Leer hoe neural networks echt werken — van backpropagation tot GPT-transformers.
            8 lectures, 40 quizvragen, volledig Nederlandstalig uitgelegd.
          </p>
          <div className="flex flex-wrap gap-3">
            {lastVisited ? (
              <Link
                href={`/lecture/${lastVisited}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 rounded-xl font-semibold text-sm hover:bg-indigo-50 transition-colors shadow-sm"
              >
                <Play className="w-4 h-4" />
                Ga verder — Lecture {lastVisited}
              </Link>
            ) : (
              <Link
                href="/lecture/1"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 rounded-xl font-semibold text-sm hover:bg-indigo-50 transition-colors shadow-sm"
              >
                <Play className="w-4 h-4" />
                Begin met Lecture 1
              </Link>
            )}
            <a
              href="https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-sm transition-colors border border-white/20"
            >
              <Video className="w-4 h-4" />
              YouTube Playlist
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            icon: <BookOpen className="w-5 h-5 text-indigo-500" />,
            waarde: `${completed.length}/8`,
            label: "Lectures voltooid",
            bg: "bg-indigo-50",
          },
          {
            icon: <Trophy className="w-5 h-5 text-amber-500" />,
            waarde: `${totaalQuizPunten}/${maxQuizPunten}`,
            label: "Quiz punten",
            bg: "bg-amber-50",
          },
          {
            icon: <CheckCircle className="w-5 h-5 text-green-500" />,
            waarde: `${Math.round((completed.length / 8) * 100)}%`,
            label: "Voortgang",
            bg: "bg-green-50",
          },
          {
            icon: <Zap className="w-5 h-5 text-violet-500" />,
            waarde: Object.keys(quizScores).length.toString(),
            label: "Quizzes gedaan",
            bg: "bg-violet-50",
          },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} rounded-xl p-4 flex flex-col gap-1`}>
            {stat.icon}
            <div className="text-2xl font-bold text-slate-900 mt-1">{stat.waarde}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Totale voortgang */}
      <ProgressBar value={completed.length} max={8} label="Totale cursusvoortgang" />

      {/* Lecture grid */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          De 8 Lectures
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lectures.map((lecture) => {
            const isDone = completed.includes(lecture.id);
            const unlocked = isUnlocked(lecture);
            const score = quizScores[lecture.id];
            const kl = lectureKleur[lecture.kleur];

            return (
              <div
                key={lecture.id}
                className={`bg-white rounded-xl border-2 transition-all overflow-hidden
                  ${isDone ? "border-green-200" : unlocked ? kl.border + " hover:shadow-md" : "border-slate-100 opacity-70"}`}
              >
                <div className={`h-1.5 ${kl.badge}`} />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${kl.bg} ${kl.text}`}>
                        {String(lecture.id).padStart(2, "0")}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${niveauKleur[lecture.niveau]}`}>
                        {niveauIcoon[lecture.niveau]} {lecture.niveau}
                      </span>
                    </div>
                    {isDone && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />}
                    {!unlocked && !isDone && <Lock className="w-4 h-4 text-slate-300 flex-shrink-0" />}
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug mb-1">
                    {lecture.titel}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3 leading-relaxed line-clamp-2">
                    {lecture.ondertitel}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {lecture.concepten.slice(0, 3).map((c) => (
                      <span key={c} className={`text-xs px-2 py-0.5 rounded-full ${kl.bg} ${kl.text} font-mono`}>
                        {c}
                      </span>
                    ))}
                    {lecture.concepten.length > 3 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                        +{lecture.concepten.length - 3}
                      </span>
                    )}
                  </div>

                  {score !== undefined && (
                    <div className="mb-3">
                      <ProgressBar value={score} max={5} label="Quiz" kleur={score >= 3 ? "green" : "amber"} />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{lecture.duur}</span>
                    {unlocked ? (
                      <Link
                        href={`/lecture/${lecture.id}`}
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg ${kl.badge} text-white hover:opacity-90 transition-opacity`}
                      >
                        {isDone ? "Herhalen" : "Start"}
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    ) : (
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Eerst lecture {lecture.prereqs[lecture.prereqs.length - 1]}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer credits */}
      <div className="text-center text-xs text-slate-400 pt-4 border-t border-slate-100">
        Gebaseerd op{" "}
        <a
          href="https://karpathy.ai/zero-to-hero.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-500 hover:underline"
        >
          Neural Networks: Zero to Hero
        </a>{" "}
        door Andrej Karpathy ·{" "}
        <a
          href="https://github.com/karpathy/nn-zero-to-hero"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-500 hover:underline"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
