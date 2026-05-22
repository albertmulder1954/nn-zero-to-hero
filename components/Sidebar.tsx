"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  LayoutDashboard,
  BookOpen,
  Code2,
  TrendingUp,
  Menu,
  X,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { lectures } from "@/lib/lecture-data";
import { getProgress } from "@/lib/progress";

const lectureIconKleuren = [
  "text-indigo-500",
  "text-violet-500",
  "text-blue-500",
  "text-cyan-500",
  "text-orange-500",
  "text-green-500",
  "text-rose-500",
  "text-amber-500",
];

function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all
        ${isActive ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}
        ${className}`}
    >
      {children}
    </Link>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const [completed, setCompleted] = useState<number[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    const p = getProgress();
    setCompleted(p.completedLectures);
  }, [pathname]);

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <Link href="/" className="flex items-center gap-2" onClick={onClose}>
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm leading-tight">Neural</div>
            <div className="font-bold text-indigo-600 text-sm leading-tight">Zero to Hero</div>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigatie */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <NavLink href="/">
          <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
          Dashboard
        </NavLink>

        {/* Lectures sectie */}
        <div className="pt-3">
          <div className="px-3 mb-1 text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            Lectures
          </div>
          <div className="space-y-0.5">
            {lectures.map((lecture, i) => {
              const isActive = pathname === `/lecture/${lecture.id}`;
              const isDone = completed.includes(lecture.id);
              return (
                <Link
                  key={lecture.id}
                  href={`/lecture/${lecture.id}`}
                  onClick={onClose}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all group
                    ${isActive ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  <span className={`font-mono font-bold text-xs w-4 flex-shrink-0 ${isActive ? "text-indigo-200" : lectureIconKleuren[i]}`}>
                    {lecture.id}
                  </span>
                  <span className="truncate flex-1 leading-tight">{lecture.slug === "micrograd" ? "Micrograd" :
                    lecture.slug === "makemore-bigrams" ? "Bigrams" :
                    lecture.slug === "makemore-mlp" ? "MLP" :
                    lecture.slug === "makemore-batchnorm" ? "BatchNorm" :
                    lecture.slug === "makemore-backprop" ? "Backprop Ninja" :
                    lecture.slug === "makemore-wavenet" ? "WaveNet" :
                    lecture.slug === "gpt" ? "GPT van scratch" :
                    "GPT Tokenizer"}</span>
                  {isDone && (
                    <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${isActive ? "bg-indigo-300" : "bg-green-500"}`} />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-1 mt-2">
          <NavLink href="/concepten">
            <GraduationCap className="w-4 h-4 flex-shrink-0" />
            Concepten
          </NavLink>
          <NavLink href="/oefeningen">
            <Code2 className="w-4 h-4 flex-shrink-0" />
            Oefeningen
          </NavLink>
          <NavLink href="/voortgang">
            <TrendingUp className="w-4 h-4 flex-shrink-0" />
            Voortgang
          </NavLink>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-200">
        <a
          href="https://karpathy.ai/zero-to-hero.html"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-500 hover:bg-slate-100 transition-all"
        >
          <ChevronRight className="w-3 h-3" />
          Karpathy's originele cursus
        </a>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-56 flex-shrink-0 flex-col bg-white border-r border-slate-200 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile toggle */}
      <div className="md:hidden fixed top-3 left-3 z-50">
        <button
          onClick={() => setOpen(true)}
          className="p-2 bg-white rounded-lg shadow-md border border-slate-200 text-slate-600"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <aside className="relative w-64 bg-white h-full shadow-xl overflow-hidden">
            <SidebarContent onClose={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
