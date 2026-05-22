"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Target,
  BookOpen,
  GitBranch,
  ExternalLink,
  CheckCircle,
  Lock,
} from "lucide-react";
import { getLectureById, lectures, niveauKleur, lectureKleur } from "@/lib/lecture-data";
import { getProgress, setLastVisited } from "@/lib/progress";
import VideoEmbed from "@/components/VideoEmbed";
import CodeSnippet from "@/components/CodeSnippet";
import QuizBlock from "@/components/QuizBlock";

export default function LecturePagina() {
  const { id } = useParams<{ id: string }>();
  const lectureId = parseInt(id, 10);
  const lecture = getLectureById(lectureId);

  const [completed, setCompleted] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<"video" | "code" | "quiz">("video");

  useEffect(() => {
    if (!isNaN(lectureId)) {
      setLastVisited(lectureId);
    }
    const p = getProgress();
    setCompleted(p.completedLectures);
  }, [lectureId]);

  if (!lecture) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500">Lecture niet gevonden.</p>
        <Link href="/" className="text-indigo-600 hover:underline mt-2 inline-block">
          Terug naar dashboard
        </Link>
      </div>
    );
  }

  const kl = lectureKleur[lecture.kleur];
  const vorigeId = lectureId > 1 ? lectureId - 1 : null;
  const volgendeId = lectureId < lectures.length ? lectureId + 1 : null;
  const isDone = completed.includes(lecture.id);

  const volgende = volgendeId ? getLectureById(volgendeId) : null;
  const isVolgendeUnlocked = volgende
    ? volgende.prereqs.every((pid) => completed.includes(pid))
    : false;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-indigo-600 transition-colors">Dashboard</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-700 font-medium">Lecture {lecture.id}</span>
      </div>

      {/* Header */}
      <div className={`${kl.bg} rounded-2xl border ${kl.border} p-6`}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${kl.badge} text-white`}>
                Lecture {String(lecture.id).padStart(2, "0")}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${niveauKleur[lecture.niveau]}`}>
                {lecture.niveau}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3 h-3" />
                {lecture.duur}
              </span>
              {isDone && (
                <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                  <CheckCircle className="w-3 h-3" />
                  Voltooid
                </span>
              )}
            </div>
            <h1 className={`text-xl font-bold ${kl.text} leading-snug mb-1`}>{lecture.titel}</h1>
            <p className="text-slate-600 text-sm">{lecture.ondertitel}</p>
          </div>
        </div>

        {/* Concepten pills */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {lecture.concepten.map((c) => (
            <span key={c} className="text-xs font-mono px-2 py-1 rounded-full bg-white/70 text-slate-700 border border-white/80">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Tab navigatie */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
        {(["video", "code", "quiz"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab === "video" ? "📺 Video" : tab === "code" ? "💻 Code" : "🧠 Quiz"}
          </button>
        ))}
      </div>

      {/* Tab inhoud */}
      {activeTab === "video" && (
        <div className="space-y-6">
          <VideoEmbed youtubeId={lecture.youtubeId} titel={lecture.titel} />

          {/* Leerdoelen */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-500" />
              Leerdoelen
            </h2>
            <ul className="space-y-2">
              {lecture.leerdoelen.map((doel, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className={`w-5 h-5 rounded-full ${kl.badge} text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold`}>
                    {i + 1}
                  </span>
                  {doel}
                </li>
              ))}
            </ul>
          </div>

          {/* Notebook link */}
          <div className="flex gap-3">
            <a
              href={lecture.notebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-sm font-medium transition-all"
            >
              <GitBranch className="w-4 h-4" />
              Notebook op GitHub
            </a>
            <a
              href={`https://colab.research.google.com/github/karpathy/nn-zero-to-hero/blob/master/lectures/${
                lecture.id <= 6 ? "makemore" : lecture.id === 7 ? "gpt" : "gpt"
              }/${lecture.notebookUrl.split("/").pop()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open in Colab
            </a>
          </div>
        </div>
      )}

      {activeTab === "code" && (
        <div className="space-y-6">
          {lecture.codeVoorbeelden.map((voorbeeld, i) => (
            <CodeSnippet
              key={i}
              titel={voorbeeld.titel}
              code={voorbeeld.code}
              uitleg={voorbeeld.uitleg}
              taal={voorbeeld.taal}
            />
          ))}

          {/* Concepten uitleg */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-500" />
              Kernconcepten in deze lecture
            </h2>
            <div className="flex flex-wrap gap-2">
              {lecture.concepten.map((c) => (
                <Link
                  key={c}
                  href={`/concepten?zoek=${encodeURIComponent(c)}`}
                  className={`text-sm font-mono px-3 py-1.5 rounded-lg ${kl.bg} ${kl.text} border ${kl.border} hover:opacity-80 transition-opacity`}
                >
                  {c} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "quiz" && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            <strong>Tip:</strong> Kijk eerst de video en bestudeer de code-voorbeelden voordat je de quiz doet.
            Je hebt 3 van de 5 vragen goed nodig om de lecture als voltooid te markeren.
          </div>
          <QuizBlock lectureId={lecture.id} vragen={lecture.quiz} />
        </div>
      )}

      {/* Navigatie */}
      <div className="flex gap-3 pt-2 border-t border-slate-100">
        {vorigeId ? (
          <Link
            href={`/lecture/${vorigeId}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Lecture {vorigeId}
          </Link>
        ) : (
          <div />
        )}
        <div className="flex-1" />
        {volgendeId && (
          isVolgendeUnlocked || isDone ? (
            <Link
              href={`/lecture/${volgendeId}`}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${kl.badge} text-white text-sm font-semibold transition-opacity hover:opacity-90`}
            >
              Lecture {volgendeId}
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-400 text-sm cursor-not-allowed">
              <Lock className="w-4 h-4" />
              Lecture {volgendeId}
            </div>
          )
        )}
      </div>
    </div>
  );
}
