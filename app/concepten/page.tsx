"use client";

import { useState, useEffect } from "react";
import { Search, GraduationCap } from "lucide-react";
import { concepten, type Concept } from "@/lib/concept-data";
import ConceptCard from "@/components/ConceptCard";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const categorieën = ["Alles", "Fundamentals", "Architectures", "Training", "Transformers"] as const;

function ConceptenInhoud() {
  const searchParams = useSearchParams();
  const [zoekterm, setZoekterm] = useState(searchParams.get("zoek") || "");
  const [actieveCategorie, setActieveCategorie] = useState<string>("Alles");

  useEffect(() => {
    const zoek = searchParams.get("zoek");
    if (zoek) setZoekterm(zoek);
  }, [searchParams]);

  const gefilterd = concepten.filter((c: Concept) => {
    const matchZoek =
      zoekterm === "" ||
      c.term.toLowerCase().includes(zoekterm.toLowerCase()) ||
      c.definitie.toLowerCase().includes(zoekterm.toLowerCase());
    const matchCat = actieveCategorie === "Alles" || c.categorie === actieveCategorie;
    return matchZoek && matchCat;
  });

  const perCategorie: Record<string, number> = {
    Alles: concepten.length,
    Fundamentals: concepten.filter((c) => c.categorie === "Fundamentals").length,
    Architectures: concepten.filter((c) => c.categorie === "Architectures").length,
    Training: concepten.filter((c) => c.categorie === "Training").length,
    Transformers: concepten.filter((c) => c.categorie === "Transformers").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-1">
          <GraduationCap className="w-6 h-6 text-indigo-600" />
          Concepten & Glossarium
        </h1>
        <p className="text-slate-500 text-sm">
          {concepten.length} kernbegrippen uit de cursus — van backpropagation tot transformers
        </p>
      </div>

      {/* Zoekbalk */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Zoek een concept (bijv. attention, softmax, BPE)..."
          value={zoekterm}
          onChange={(e) => setZoekterm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
        />
      </div>

      {/* Categorie-tabs */}
      <div className="flex flex-wrap gap-2">
        {categorieën.map((cat) => (
          <button
            key={cat}
            onClick={() => setActieveCategorie(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              actieveCategorie === cat
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
            }`}
          >
            {cat}
            <span className={`ml-1.5 text-xs ${actieveCategorie === cat ? "text-indigo-200" : "text-slate-400"}`}>
              ({perCategorie[cat]})
            </span>
          </button>
        ))}
      </div>

      {/* Resultaten teller */}
      <p className="text-xs text-slate-500">
        {gefilterd.length} concept{gefilterd.length !== 1 ? "en" : ""} gevonden
      </p>

      {/* Concept grid */}
      {gefilterd.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gefilterd.map((concept) => (
            <ConceptCard key={concept.term} concept={concept} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-400">
          <GraduationCap className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>Geen concepten gevonden voor &quot;{zoekterm}&quot;</p>
        </div>
      )}
    </div>
  );
}

export default function ConceptenPagina() {
  return (
    <Suspense fallback={<div className="text-slate-400 text-sm">Laden...</div>}>
      <ConceptenInhoud />
    </Suspense>
  );
}
