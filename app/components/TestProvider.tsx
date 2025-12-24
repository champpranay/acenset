// components/TestProvider.tsx
"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
  useMemo,
} from "react";

/**
 * Monochrome test provider: only black & white UI decisions in consumer components.
 *
 * Exposes:
 * - questions (local fallback data)
 * - index, setIndex
 * - answers, selectAnswer
 * - bookmarks, toggleBookmark
 * - flags, toggleFlag
 * - notes, setNote (autosaves to localStorage)
 * - timers: globalTime, perQuestionTime
 * - pause/resume, showShortcuts, showReview, showResults
 * - functions: submit, reset, downloadResults
 */

type Q = {
  id: number;
  question: string;
  options: string[];
  answerIndex?: number;
};

const FALLBACK_QUESTIONS: Q[] = [
  { id: 1, question: "Which of these is NOT prime?", options: ["2", "3", "9", "11"], answerIndex: 2 },
  { id: 2, question: "If A = 60°, complement is?", options: ["20°", "30°", "40°", "50°"], answerIndex: 1 },
  { id: 3, question: "Next in 2,4,8,16...?", options: ["32", "24", "18", "36"], answerIndex: 0 },
  { id: 4, question: "15% of 200?", options: ["25", "30", "35", "40"], answerIndex: 1 },
  { id: 5, question: "Solve 3x+7=22", options: ["x=3", "x=5", "x=7", "x=9"], answerIndex: 1 },
];

type Answer = { questionId: number; selected: number; timeSpent?: number };

type ProviderState = {
  questions: Q[];
  index: number;
  setIndex: (i: number) => void;
  answers: Answer[];
  selectAnswer: (opt: number) => void;
  bookmarks: number[];
  toggleBookmark: (qid?: number) => void;
  flags: number[];
  toggleFlag: (qid?: number) => void;
  notes: Record<number, string>;
  setNote: (qid: number, text: string) => void;
  globalTime: number;
  perQuestionTime: Record<number, number>;
  isPaused: boolean;
  togglePause: () => void;
  showShortcuts: boolean;
  setShowShortcuts: (v: boolean) => void;
  showReview: boolean;
  setShowReview: (v: boolean) => void;
  showResults: boolean;
  submit: () => void;
  resetAll: () => void;
  downloadResults: () => void;
};

const TestContext = createContext<ProviderState | null>(null);
export const useTest = () => {
  const ctx = useContext(TestContext);
  if (!ctx) throw new Error("useTest must be used inside TestProvider");
  return ctx;
};

const STORAGE_KEY = "ace_practice_state_v1";
const NOTES_KEY = "ace_practice_notes_v1";

export function TestProvider({ children }: { children: ReactNode }) {
  // DATA (could be fetched; fallback for now)
  const questions = useMemo(() => FALLBACK_QUESTIONS, []);

  // CORE STATE (stable hook ordering)
  const [index, setIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [flags, setFlags] = useState<number[]>([]);
  const [notes, setNotesState] = useState<Record<number, string>>({});
  const [globalTime, setGlobalTime] = useState<number>(0);
  const perQuestionTime = useRef<Record<number, number>>({});
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [showShortcuts, setShowShortcuts] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);

  // per-question timer tracking
  const currentQStart = useRef<number | null>(null);

  // Load persisted notes + basic state once
  useEffect(() => {
    try {
      const rawNotes = localStorage.getItem(NOTES_KEY);
      if (rawNotes) setNotesState(JSON.parse(rawNotes));

      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed) {
          setAnswers(parsed.answers ?? []);
          setBookmarks(parsed.bookmarks ?? []);
          setFlags(parsed.flags ?? []);
          setIndex(parsed.index ?? 0);
          setGlobalTime(parsed.globalTime ?? 0);
          perQuestionTime.current = parsed.perQuestionTime ?? {};
        }
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist notes
  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {}
  }, [notes]);

  // Persist snapshot (autosave)
  useEffect(() => {
    try {
      const payload = {
        answers,
        bookmarks,
        flags,
        index,
        globalTime,
        perQuestionTime: perQuestionTime.current,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [answers, bookmarks, flags, index, globalTime]);

  // Global timer
  useEffect(() => {
    if (isPaused || showResults) return;
    const id = setInterval(() => setGlobalTime((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [isPaused, showResults]);

  // Per-question timer: start on index change/unpause, stop on index change/pause
  useEffect(() => {
    // ensure entry exists
    const qid = questions[index]?.id;
    if (qid && perQuestionTime.current[qid] == null) perQuestionTime.current[qid] = 0;

    if (isPaused || showResults) {
      currentQStart.current = null;
      return;
    }
    // start tick
    currentQStart.current = Date.now();
    const id = setInterval(() => {
      if (!currentQStart.current) return;
      const now = Date.now();
      const elapsedSec = Math.floor((now - currentQStart.current) / 1000);
      // accumulate and reset start so we don't double-count
      perQuestionTime.current[qid] = (perQuestionTime.current[qid] || 0) + elapsedSec;
      currentQStart.current = Date.now();
    }, 5000);

    return () => {
      // flush
      if (currentQStart.current) {
        const now = Date.now();
        const elapsedSec = Math.floor((now - currentQStart.current) / 1000);
        perQuestionTime.current[qid] = (perQuestionTime.current[qid] || 0) + elapsedSec;
        currentQStart.current = null;
      }
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, isPaused, showResults]);

  // ACTIONS
  const selectAnswer = (opt: number) => {
    const qid = questions[index].id;
    setAnswers((prev) => {
      const found = prev.find((p) => p.questionId === qid);
      if (found) {
        return prev.map((p) => (p.questionId === qid ? { ...p, selected: opt } : p));
      }
      return [...prev, { questionId: qid, selected: opt, timeSpent: perQuestionTime.current[qid] || 0 }];
    });
  };

  const toggleBookmark = (qidParam?: number) => {
    const qid = qidParam ?? questions[index].id;
    setBookmarks((prev) => (prev.includes(qid) ? prev.filter((p) => p !== qid) : [...prev, qid]));
  };

  const toggleFlag = (qidParam?: number) => {
    const qid = qidParam ?? questions[index].id;
    setFlags((prev) => (prev.includes(qid) ? prev.filter((p) => p !== qid) : [...prev, qid]));
  };

  const setNote = (qid: number, text: string) => {
    setNotesState((prev) => {
      const next = { ...prev, [qid]: text };
      try {
        localStorage.setItem(NOTES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const togglePause = () => setIsPaused((p) => !p);

  const submit = () => {
    // flush timers
    const qid = questions[index]?.id;
    if (currentQStart.current && qid) {
      const elapsed = Math.floor((Date.now() - currentQStart.current) / 1000);
      perQuestionTime.current[qid] = (perQuestionTime.current[qid] || 0) + elapsed;
      currentQStart.current = null;
    }
    // attach timeSpent
    setAnswers((prev) => prev.map((a) => ({ ...a, timeSpent: perQuestionTime.current[a.questionId] || a.timeSpent || 0 })));
    setShowResults(true);
  };

  const resetAll = () => {
    setIndex(0);
    setAnswers([]);
    setBookmarks([]);
    setFlags([]);
    setNotesState({});
    perQuestionTime.current = {};
    setGlobalTime(0);
    setIsPaused(false);
    setShowResults(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(NOTES_KEY);
    } catch {}
  };

const downloadResults = () => {
  const lines: string[] = [];

  lines.push(`AceNset Practice Results - ${new Date().toLocaleString()}`);
  lines.push(`Total Questions: ${questions.length}`);
  lines.push(`Elapsed: ${globalTime}s`);
  lines.push("");

  for (const q of questions) {
    const ans = answers.find((a) => a.questionId === q.id);

    lines.push(`Q: ${q.question}`);

    // Corrected answer text
    if (ans) {
      const userAnswerText = q.options[ans.selected];
      lines.push(`Your answer: ${userAnswerText}`);
    } else {
      lines.push(`Your answer: Not answered`);
    }

    // Correct answer text
    if (typeof q.answerIndex !== "undefined") {
      const correctText = q.options[q.answerIndex];
      lines.push(`Correct: ${correctText}`);
    }

    lines.push(`Bookmarked: ${bookmarks.includes(q.id) ? "Yes" : "No"}`);
    lines.push(`Flagged: ${flags.includes(q.id) ? "Yes" : "No"}`);
    lines.push(`TimeSpent: ${perQuestionTime.current[q.id] || 0}s`);

    if (notes[q.id]) {
      lines.push(`Note: ${notes[q.id]}`);
    }

    lines.push(""); // blank line between questions
  }

  const blob = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ace_practice_${new Date()
    .toISOString()
    .replace(/[:.]/g, "-")}.txt`;
  a.click();

  URL.revokeObjectURL(url);
};


  // Provider payload
  const payload: ProviderState = {
    questions,
    index,
    setIndex,
    answers,
    selectAnswer,
    bookmarks,
    toggleBookmark,
    flags,
    toggleFlag,
    notes,
    setNote,
    globalTime,
    perQuestionTime: perQuestionTime.current,
    isPaused,
    togglePause,
    showShortcuts,
    setShowShortcuts,
    showReview,
    setShowReview,
    showResults,
    submit,
    resetAll,
    downloadResults,
  };

  return <TestContext.Provider value={payload}>{children}</TestContext.Provider>;
}
