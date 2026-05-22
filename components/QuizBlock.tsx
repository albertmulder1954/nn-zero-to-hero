"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight } from "lucide-react";
import { type QuizVraag } from "@/lib/lecture-data";
import { setQuizScore, getProgress } from "@/lib/progress";

interface Props {
  lectureId: number;
  vragen: QuizVraag[];
}

export default function QuizBlock({ lectureId, vragen }: Props) {
  const [fase, setFase] = useState<"start" | "bezig" | "klaar">("start");
  const [huidig, setHuidig] = useState(0);
  const [gekozen, setGekozen] = useState<number | null>(null);
  const [antwoorden, setAntwoorden] = useState<(number | null)[]>(Array(vragen.length).fill(null));
  const [vorigeScore, setVorigeScore] = useState<number | null>(null);

  useEffect(() => {
    const p = getProgress();
    if (p.quizScores[lectureId] !== undefined) {
      setVorigeScore(p.quizScores[lectureId]);
    }
  }, [lectureId]);

  const vraag = vragen[huidig];
  const totaalGoed = antwoorden.filter((a, i) => a === vragen[i].correct).length;
  const geslaagd = totaalGoed >= Math.ceil(vragen.length * 0.6);

  function bevestig() {
    if (gekozen === null) return;
    const nieuw = [...antwoorden];
    nieuw[huidig] = gekozen;
    setAntwoorden(nieuw);

    if (huidig < vragen.length - 1) {
      setTimeout(() => {
        setHuidig(huidig + 1);
        setGekozen(null);
      }, 1200);
    } else {
      setTimeout(() => {
        const score = nieuw.filter((a, i) => a === vragen[i].correct).length;
        setQuizScore(lectureId, score);
        setVorigeScore(score);
        setFase("klaar");
      }, 1200);
    }
  }

  function reset() {
    setFase("start");
    setHuidig(0);
    setGekozen(null);
    setAntwoorden(Array(vragen.length).fill(null));
  }

  if (fase === "start") {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl border border-indigo-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Kennisquiz</h3>
            <p className="text-sm text-slate-500">{vragen.length} vragen · Slagingsgrens 60%</p>
          </div>
        </div>
        {vorigeScore !== null && (
          <div className="mb-4 p-3 bg-white rounded-xl border border-indigo-100 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
            <span className="text-sm text-slate-600">
              Vorige score: <strong className="text-slate-900">{vorigeScore}/{vragen.length}</strong>
            </span>
          </div>
        )}
        <button
          onClick={() => setFase("bezig")}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {vorigeScore !== null ? "Opnieuw doen" : "Start quiz"}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (fase === "klaar") {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="text-center mb-6">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${geslaagd ? "bg-green-100" : "bg-red-100"}`}>
            {geslaagd ? (
              <Trophy className="w-8 h-8 text-green-600" />
            ) : (
              <XCircle className="w-8 h-8 text-red-500" />
            )}
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">
            {geslaagd ? "Geslaagd!" : "Nog niet geslaagd"}
          </h3>
          <p className="text-slate-500 text-sm">
            {totaalGoed} van {vragen.length} vragen correct
          </p>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${geslaagd ? "bg-green-500" : "bg-red-400"}`}
              style={{ width: `${(totaalGoed / vragen.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Overzicht per vraag */}
        <div className="space-y-3 mb-6">
          {vragen.map((v, i) => {
            const isGoed = antwoorden[i] === v.correct;
            return (
              <div key={i} className={`p-3 rounded-xl border text-sm ${isGoed ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
                <div className="flex items-start gap-2">
                  {isGoed ? (
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-medium text-slate-800 mb-1">{v.vraag}</p>
                    {!isGoed && (
                      <p className="text-slate-600 text-xs">
                        Correct: <span className="font-semibold">{v.opties[v.correct]}</span>
                      </p>
                    )}
                    <p className="text-slate-500 text-xs mt-1 italic">{v.uitleg}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={reset}
          className="w-full py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Opnieuw proberen
        </button>
      </div>
    );
  }

  // Bezig
  const bevestigd = antwoorden[huidig] !== null;
  const isGoed = bevestigd && antwoorden[huidig] === vraag.correct;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      {/* Voortgang */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-slate-500 font-medium">
          Vraag {huidig + 1} van {vragen.length}
        </span>
        <div className="flex gap-1">
          {vragen.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i < huidig
                  ? antwoorden[i] === vragen[i].correct
                    ? "bg-green-500"
                    : "bg-red-400"
                  : i === huidig
                  ? "bg-indigo-500"
                  : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Vraag */}
      <h3 className="font-semibold text-slate-900 text-base mb-4 leading-snug">{vraag.vraag}</h3>

      {/* Opties */}
      <div className="space-y-2 mb-4">
        {vraag.opties.map((optie, i) => {
          let stijl = "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer";
          if (bevestigd) {
            if (i === vraag.correct) stijl = "border-green-400 bg-green-50 cursor-default";
            else if (i === antwoorden[huidig]) stijl = "border-red-400 bg-red-50 cursor-default";
            else stijl = "border-slate-100 bg-slate-50 opacity-60 cursor-default";
          } else if (gekozen === i) {
            stijl = "border-indigo-500 bg-indigo-50 cursor-pointer";
          }

          return (
            <button
              key={i}
              onClick={() => !bevestigd && setGekozen(i)}
              disabled={bevestigd}
              className={`w-full text-left p-3 rounded-xl border-2 text-sm transition-all ${stijl}`}
            >
              <div className="flex items-start gap-3">
                <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5
                  ${!bevestigd && gekozen === i ? "border-indigo-500 bg-indigo-500 text-white" : "border-slate-300 text-slate-400"}
                  ${bevestigd && i === vraag.correct ? "border-green-500 bg-green-500 text-white" : ""}
                  ${bevestigd && i === antwoorden[huidig] && i !== vraag.correct ? "border-red-500 bg-red-500 text-white" : ""}
                `}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-slate-700 leading-snug">{optie}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback na beantwoording */}
      {bevestigd && (
        <div className={`p-3 rounded-xl text-sm mb-4 ${isGoed ? "bg-green-50 border border-green-200 text-green-800" : "bg-red-50 border border-red-200 text-red-800"}`}>
          <div className="flex items-start gap-2">
            {isGoed ? <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
            <p>{vraag.uitleg}</p>
          </div>
        </div>
      )}

      {/* Knop */}
      {!bevestigd && (
        <button
          onClick={bevestig}
          disabled={gekozen === null}
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-xl transition-colors text-sm"
        >
          Bevestig antwoord
        </button>
      )}
    </div>
  );
}
