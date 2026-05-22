import Link from "next/link";
import { type Concept } from "@/lib/concept-data";
import { ArrowUpRight } from "lucide-react";

const categorieKleuren: Record<string, string> = {
  Fundamentals: "bg-indigo-100 text-indigo-700",
  Architectures: "bg-blue-100 text-blue-700",
  Training: "bg-amber-100 text-amber-700",
  Transformers: "bg-rose-100 text-rose-700",
};

export default function ConceptCard({ concept }: { concept: Concept }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-mono font-semibold text-slate-900 text-sm group-hover:text-indigo-700 transition-colors">
          {concept.term}
        </h3>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${categorieKleuren[concept.categorie]}`}>
          {concept.categorie}
        </span>
      </div>
      <p className="text-slate-600 text-xs leading-relaxed mb-3">{concept.definitie}</p>
      {concept.lectureRef && (
        <Link
          href={`/lecture/${concept.lectureRef}`}
          className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
        >
          Lecture {concept.lectureRef}
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      )}
    </div>
  );
}
