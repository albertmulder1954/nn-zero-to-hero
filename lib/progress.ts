"use client";

export interface Progress {
  completedLectures: number[];
  quizScores: Record<number, number>;
  completedNotebooks: number[];
  lastVisited: number | null;
}

const STORAGE_KEY = "nn-hero-progress";

const defaultProgress: Progress = {
  completedLectures: [],
  quizScores: {},
  completedNotebooks: [],
  lastVisited: null,
};

export function getProgress(): Progress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultProgress, ...JSON.parse(raw) } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

function saveProgress(p: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

export function setQuizScore(lectureId: number, score: number) {
  const p = getProgress();
  p.quizScores[lectureId] = score;
  if (score >= 3 && !p.completedLectures.includes(lectureId)) {
    p.completedLectures = [...p.completedLectures, lectureId];
  }
  saveProgress(p);
}

export function markNotebookDone(lectureId: number, done: boolean) {
  const p = getProgress();
  if (done) {
    if (!p.completedNotebooks.includes(lectureId)) {
      p.completedNotebooks = [...p.completedNotebooks, lectureId];
    }
  } else {
    p.completedNotebooks = p.completedNotebooks.filter((id) => id !== lectureId);
  }
  saveProgress(p);
}

export function setLastVisited(lectureId: number) {
  const p = getProgress();
  p.lastVisited = lectureId;
  saveProgress(p);
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
