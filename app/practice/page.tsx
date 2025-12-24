"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import {
  Clock,
  Pause,
  Play,
  Download,
  HelpCircle,
  ChevronDown,
} from "lucide-react";
import NavBar from "../components/NavBar";
// ============= TYPES & DATA =============
interface Question {
  id: string;
  question: string;
  options: string[];
  answerIndex?: number;
  difficulty: "easy" | "medium" | "hard";
  subject: string;
  topic: string;
}

interface Answer {
  questionId: string;
  selected: number;
  timeSpent: number;
}

interface TestContextType {
  questions: Question[];
  index: number;
  setIndex: (i: number) => void;
  answers: Answer[];
  selectAnswer: (optionIndex: number) => void;
  bookmarks: string[];
  toggleBookmark: () => void;
  flags: string[];
  toggleFlag: () => void;
  notes: Record<string, string>;
  setNote: (qId: string, text: string) => void;
  globalTime: number;
  isPaused: boolean;
  togglePause: () => void;
  submit: () => void;
  resetAll: () => void;
  downloadResults: () => void;
  showShortcuts: boolean;
  setShowShortcuts: (v: boolean) => void;
  showReview: boolean;
  setShowReview: (v: boolean) => void;
  showResults: boolean;
  selectedQuestionId: string | null;
  setSelectedQuestionId: (id: string | null) => void;
}

const TestContext = createContext<TestContextType | null>(null);

const SAMPLE_QUESTIONS: Question[] = [
  // Logical Reasoning - Series, Blood Relations, Family Tree
  {
    id: "q1",
    question:
      "If A is the father of B, and B is the brother of C, what is A to C?",
    options: ["Father", "Uncle", "Brother", "Grandfather"],
    answerIndex: 0,
    difficulty: "easy",
    subject: "Logical Reasoning",
    topic: "Series, Blood Relations, Family Tree",
  },
  {
    id: "q2",
    question: "Complete the series: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "46"],
    answerIndex: 1,
    difficulty: "medium",
    subject: "Logical Reasoning",
    topic: "Series, Blood Relations, Family Tree",
  },

  // Logical Reasoning - Simple & Compound Interest
  {
    id: "q3",
    question:
      "What is the simple interest on $1000 at 5% per annum for 2 years?",
    options: ["$50", "$100", "$150", "$200"],
    answerIndex: 1,
    difficulty: "easy",
    subject: "Logical Reasoning",
    topic: "Simple & Compound Interest",
  },

  // Logical Reasoning - Direction Sense
  {
    id: "q4",
    question:
      "If you walk 10m North, then turn right and walk 5m, which direction are you from the start?",
    options: ["North-East", "South-East", "North-West", "South-West"],
    answerIndex: 0,
    difficulty: "easy",
    subject: "Logical Reasoning",
    topic: "Direction Sense",
  },

  // Logical Reasoning - Puzzles
  {
    id: "q5",
    question:
      "If all roses are flowers and some flowers are red, can we conclude that some roses are red?",
    options: ["Yes", "No", "Cannot be determined", "Sometimes"],
    answerIndex: 2,
    difficulty: "hard",
    subject: "Logical Reasoning",
    topic: "Puzzles",
  },

  // Logical Reasoning - Seating Arrangement
  {
    id: "q6",
    question:
      "5 people A, B, C, D, E are sitting in a row. A is between B and C. Who is in the middle if D is at one end?",
    options: ["A", "B", "C", "E"],
    answerIndex: 0,
    difficulty: "medium",
    subject: "Logical Reasoning",
    topic: "Seating Arrangement",
  },

  // Logical Reasoning - Venn Diagram
  {
    id: "q7",
    question:
      "In a class of 50, 30 play cricket, 25 play football. How many play both if all play at least one?",
    options: ["5", "10", "15", "20"],
    answerIndex: 0,
    difficulty: "easy",
    subject: "Logical Reasoning",
    topic: "Venn Diagram",
  },

  // Logical Reasoning - Coding-Decoding
  {
    id: "q8",
    question: "If MOBILE is coded as NPCJMF, how is LAPTOP coded?",
    options: ["MBQUPQ", "MBQUPP", "MCQUPQ", "MCQUPP"],
    answerIndex: 0,
    difficulty: "medium",
    subject: "Logical Reasoning",
    topic: "Coding-Decoding",
  },

  // Mathematics - Number Theory
  {
    id: "q9",
    question: "What is the HCF of 48 and 64?",
    options: ["8", "16", "24", "32"],
    answerIndex: 1,
    difficulty: "easy",
    subject: "Mathematics",
    topic: "Number Theory",
  },
  {
    id: "q10",
    question: "How many prime numbers are there between 1 and 20?",
    options: ["6", "7", "8", "9"],
    answerIndex: 2,
    difficulty: "medium",
    subject: "Mathematics",
    topic: "Number Theory",
  },

  // Mathematics - Probability and Statistics
  {
    id: "q11",
    question:
      "What is the probability of getting a head when tossing a fair coin?",
    options: ["0.25", "0.5", "0.75", "1"],
    answerIndex: 1,
    difficulty: "easy",
    subject: "Mathematics",
    topic: "Probability and Statistics",
  },
  {
    id: "q12",
    question:
      "If two dice are thrown, what is the probability of getting a sum of 7?",
    options: ["1/6", "1/12", "1/9", "1/8"],
    answerIndex: 0,
    difficulty: "medium",
    subject: "Mathematics",
    topic: "Probability and Statistics",
  },

  // Mathematics - Permutation and Combinations
  {
    id: "q13",
    question: "How many ways can 5 people be arranged in a row?",
    options: ["24", "60", "120", "720"],
    answerIndex: 2,
    difficulty: "easy",
    subject: "Mathematics",
    topic: "Permutation and Combinations",
  },

  // Mathematics - Ratio and Proportion
  {
    id: "q14",
    question: "If 3:4 = x:16, find x",
    options: ["8", "10", "12", "14"],
    answerIndex: 2,
    difficulty: "easy",
    subject: "Mathematics",
    topic: "Ratio and Proportion",
  },

  // Mathematics - Exponentials and Logarithms
  {
    id: "q15",
    question: "What is log₁₀(1000)?",
    options: ["2", "3", "4", "5"],
    answerIndex: 1,
    difficulty: "easy",
    subject: "Mathematics",
    topic: "Exponentials and Logarithms",
  },
];

// ============= TEST PROVIDER =============
function TestProvider({ children }: { children: React.ReactNode }) {
  const [questions] = useState<Question[]>(SAMPLE_QUESTIONS);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(
    null
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [flags, setFlags] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [globalTime, setGlobalTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    if (isPaused || showResults) return;
    const timer = setInterval(() => setGlobalTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [isPaused, showResults]);

  const selectAnswer = (optionIndex: number) => {
    const q = questions[index];
    setAnswers((prev) => {
      const existing = prev.find((a) => a.questionId === q.id);
      if (existing) {
        return prev.map((a) =>
          a.questionId === q.id ? { ...a, selected: optionIndex } : a
        );
      }
      return [
        ...prev,
        { questionId: q.id, selected: optionIndex, timeSpent: 0 },
      ];
    });
  };

  const toggleBookmark = () => {
    const qId = questions[index].id;
    setBookmarks((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const toggleFlag = () => {
    const qId = questions[index].id;
    setFlags((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const setNote = (qId: string, text: string) => {
    setNotes((prev) => ({ ...prev, [qId]: text }));
  };

  const togglePause = () => setIsPaused((p) => !p);

  const submit = () => {
    setShowResults(true);
    setIsPaused(true);
  };

  const resetAll = () => {
    setAnswers([]);
    setBookmarks([]);
    setFlags([]);
    setNotes({});
    setGlobalTime(0);
    setIndex(0);
    setIsPaused(false);
    setShowResults(false);
    setSelectedQuestionId(null);
  };

  const downloadResults = () => {
    const data = {
      answers,
      bookmarks,
      flags,
      notes,
      totalTime: globalTime,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "test-results.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <TestContext.Provider
      value={{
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
        isPaused,
        togglePause,
        submit,
        resetAll,
        downloadResults,
        showShortcuts,
        setShowShortcuts,
        showReview,
        setShowReview,
        showResults,
        selectedQuestionId,
        setSelectedQuestionId,
      }}
    >
      {children}
    </TestContext.Provider>
  );
}

function useTest() {
  const ctx = useContext(TestContext);
  if (!ctx) throw new Error("useTest must be used within TestProvider");
  return ctx;
}

// ============= QUESTION SELECTION PAGE =============
function QuestionSelectionPage() {
  const { questions, setSelectedQuestionId, setIndex } = useTest();
  const [filterType, setFilterType] = useState<
    "difficulty" | "subject" | "topic"
  >("difficulty");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Get unique subjects and topics
  const subjects = Array.from(new Set(questions.map((q) => q.subject)));
  const topics = Array.from(new Set(questions.map((q) => q.topic)));

  const filteredQuestions = questions.filter((q) => {
    if (selectedFilter === "all") return true;

    if (filterType === "difficulty") {
      return q.difficulty === selectedFilter;
    } else if (filterType === "subject") {
      return q.subject === selectedFilter;
    } else if (filterType === "topic") {
      return q.topic === selectedFilter;
    }
    return true;
  });

  const handleQuestionClick = (questionId: string) => {
    const idx = questions.findIndex((q) => q.id === questionId);
    if (idx >= 0) {
      setIndex(idx);
      setSelectedQuestionId(questionId);
    }
  };

  // Reset filter when changing filter type
  const handleFilterTypeChange = (type: "difficulty" | "subject" | "topic") => {
    setFilterType(type);
    setSelectedFilter("all");
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">AceNset Practice</h1>
        <p className="text-white/70 mb-8">
          Select a question to start practicing
        </p>

        {/* Filter Type Selector */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => handleFilterTypeChange("difficulty")}
            className={`px-6 py-2 rounded-md border transition-all ${
              filterType === "difficulty"
                ? "bg-white text-black border-white"
                : "bg-black border-white/20 text-white hover:border-white/50"
            }`}
          >
            By Difficulty
          </button>
          <button
            onClick={() => handleFilterTypeChange("subject")}
            className={`px-6 py-2 rounded-md border transition-all ${
              filterType === "subject"
                ? "bg-white text-black border-white"
                : "bg-black border-white/20 text-white hover:border-white/50"
            }`}
          >
            By Subject
          </button>
          <button
            onClick={() => handleFilterTypeChange("topic")}
            className={`px-6 py-2 rounded-md border transition-all ${
              filterType === "topic"
                ? "bg-white text-black border-white"
                : "bg-black border-white/20 text-white hover:border-white/50"
            }`}
          >
            By Topic
          </button>
        </div>

        {/* Filter Options */}
        <div className="mb-6">
          {filterType === "difficulty" && (
            <div className="flex flex-wrap gap-2">
              {["all", "easy", "medium", "hard"].map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFilter(f)}
                  className={`px-4 py-2 rounded-md border transition-all ${
                    selectedFilter === f
                      ? "bg-white text-black border-white"
                      : "bg-black border-white/20 text-white hover:border-white/50"
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          )}

          {filterType === "subject" && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedFilter("all")}
                className={`px-4 py-2 rounded-md border transition-all ${
                  selectedFilter === "all"
                    ? "bg-white text-black border-white"
                    : "bg-black border-white/20 text-white hover:border-white/50"
                }`}
              >
                All Subjects
              </button>
              {subjects.map((subject) => (
                <button
                  key={subject}
                  onClick={() => setSelectedFilter(subject)}
                  className={`px-4 py-2 rounded-md border transition-all ${
                    selectedFilter === subject
                      ? "bg-white text-black border-white"
                      : "bg-black border-white/20 text-white hover:border-white/50"
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          )}

          {filterType === "topic" && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedFilter("all")}
                className={`px-4 py-2 rounded-md border transition-all ${
                  selectedFilter === "all"
                    ? "bg-white text-black border-white"
                    : "bg-black border-white/20 text-white hover:border-white/50"
                }`}
              >
                All Topics
              </button>
              {topics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedFilter(topic)}
                  className={`px-4 py-2 rounded-md border transition-all ${
                    selectedFilter === topic
                      ? "bg-white text-black border-white"
                      : "bg-black border-white/20 text-white hover:border-white/50"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Question count */}
        <div className="text-white/70 mb-4">
          Showing {filteredQuestions.length} question
          {filteredQuestions.length !== 1 ? "s" : ""}
        </div>

        {/* Questions grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredQuestions.map((q, idx) => {
            const globalIdx = questions.findIndex((qq) => qq.id === q.id);
            return (
              <button
                key={q.id}
                onClick={() => handleQuestionClick(q.id)}
                className="bg-black border border-white/10 rounded-lg p-6 text-left hover:border-white/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-white/50 text-sm">Q{globalIdx + 1}</div>
                  <div
                    className={`px-2 py-1 rounded text-xs ${
                      q.difficulty === "easy"
                        ? "bg-green-500/20 text-green-300 border border-green-500/30"
                        : q.difficulty === "medium"
                        ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                        : "bg-red-500/20 text-red-300 border border-red-500/30"
                    }`}
                  >
                    {q.difficulty}
                  </div>
                </div>

                <div className="text-white font-medium line-clamp-2 group-hover:text-white/90 mb-3">
                  {q.question}
                </div>

                <div className="flex flex-col gap-1 text-xs text-white/60">
                  <div>
                    <span className="text-white/40">Subject:</span> {q.subject}
                  </div>
                  <div>
                    <span className="text-white/40">Topic:</span> {q.topic}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {filteredQuestions.length === 0 && (
          <div className="text-center text-white/50 py-12">
            No questions found for the selected filter
          </div>
        )}
      </div>
    </div>
  );
}

// ============= PRACTICE PAGE (NO SIDEBAR) =============
function HeaderBar() {
  const {
    globalTime,
    isPaused,
    togglePause,
    downloadResults,
    setShowShortcuts,
  } = useTest();
  const minutes = Math.floor(globalTime / 60);
  const seconds = globalTime % 60;

  return (
    <header className="w-full bg-black border-b border-white/10 p-4 flex items-center justify-between">
      <div>
        <h1 className="text-white text-2xl font-bold">AceNset Practice</h1>
        <p className="text-white/70 text-sm">Monochrome — black & white</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="px-3 py-2 rounded-md bg-white text-black font-mono">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>

        <button
          onClick={() => togglePause()}
          className="px-3 py-2 bg-black border border-white rounded-md"
          aria-label={isPaused ? "Resume" : "Pause"}
        >
          {isPaused ? (
            <Play className="text-white" />
          ) : (
            <Pause className="text-white" />
          )}
        </button>

        <button
          onClick={() => downloadResults()}
          className="px-3 py-2 bg-black border border-white rounded-md"
          aria-label="Download results"
        >
          <Download className="text-white" />
        </button>

        <button
          onClick={() => setShowShortcuts(true)}
          className="px-3 py-2 bg-black border border-white rounded-md"
          aria-label="Shortcuts"
        >
          <HelpCircle className="text-white" />
        </button>
      </div>
    </header>
  );
}

function QuestionCard() {
  const {
    questions,
    index,
    selectAnswer,
    answers,
    bookmarks,
    toggleBookmark,
    flags,
    toggleFlag,
    notes,
    setNote,
  } = useTest();

  const q = questions[index];
  const currentAnswer = answers.find((a) => a.questionId === q.id);

  return (
    <div className="flex-1 p-6">
      <div className="bg-black border border-white/10 rounded-xl p-6 max-w-4xl mx-auto">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="text-white text-lg font-semibold">
              Q{index + 1}. {q.question}
            </div>
            <div className="flex gap-4 mt-2 text-sm">
              <div className="text-white/50">
                <span className="text-white/40">Subject:</span> {q.subject}
              </div>
              <div className="text-white/50">
                <span className="text-white/40">Topic:</span> {q.topic}
              </div>
              <div
                className={`px-2 py-0.5 rounded text-xs ${
                  q.difficulty === "easy"
                    ? "bg-green-500/20 text-green-300"
                    : q.difficulty === "medium"
                    ? "bg-yellow-500/20 text-yellow-300"
                    : "bg-red-500/20 text-red-300"
                }`}
              >
                {q.difficulty}
              </div>
            </div>
            <div className="text-white/70 text-sm mt-2">
              Select one option (1–4)
            </div>
          </div>

          <div className="flex gap-2 items-center ml-4">
            <button
              onClick={() => toggleBookmark()}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-white bg-black"
              aria-label="Toggle bookmark"
              title="Bookmark"
            >
              {bookmarks.includes(q.id) ? (
                <div className="w-3 h-3 rounded-full bg-white" />
              ) : (
                <div className="w-3 h-3 rounded-full border border-white/40" />
              )}
            </button>

            <button
              onClick={() => toggleFlag()}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-white bg-black"
              aria-label="Toggle flag"
              title="Flag"
            >
              {flags.includes(q.id) ? (
                <div className="w-3 h-3 rounded-full border border-white" />
              ) : (
                <div className="w-3 h-3 rounded-full border border-white/40" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          {q.options.map((opt, oi) => {
            const isSelected = currentAnswer?.selected === oi;
            const btnCls = `text-left px-4 py-3 rounded-md border ${
              isSelected
                ? "bg-white text-black border-white"
                : "bg-black border-white/10 text-white"
            }`;

            return (
              <button
                key={oi}
                onClick={() => selectAnswer(oi)}
                className={btnCls}
                aria-pressed={isSelected}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-black border border-white/10 flex items-center justify-center text-white text-sm">
                      {oi + 1}
                    </div>
                    <div className="text-white">{opt}</div>
                  </div>

                  <div className="text-white/50 text-sm">Press {oi + 1}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <label className="text-white/70 text-sm">Notes (autosaved)</label>
          <textarea
            value={notes[q.id] ?? ""}
            onChange={(e) => setNote(q.id, e.target.value)}
            className="mt-2 w-full min-h-[100px] bg-black border border-white/10 text-white p-3 rounded-md resize-vertical"
            placeholder="Type your private notes for this question..."
          />
        </div>
      </div>
    </div>
  );
}

function RightPanel() {
  const {
    answers,
    questions,
    submit,
    resetAll,
    bookmarks,
    flags,
    index,
    setIndex,
    setSelectedQuestionId,
  } = useTest();
  const answered = answers.length;

  const handleBackToSelection = () => {
    setSelectedQuestionId(null);
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
    }
  };

  const handlePrevious = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <aside className="w-80 bg-black border-l border-white/10 p-4 flex flex-col gap-4">
      <div className="text-white font-semibold">Overview</div>

      <div className="bg-black border border-white/10 p-3 rounded-md text-white text-sm">
        <div>Answered: {answered}</div>
        <div>Total: {questions.length}</div>
        <div>Bookmarked: {bookmarks.length}</div>
        <div>Flagged: {flags.length}</div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handlePrevious}
          disabled={index === 0}
          className="flex-1 py-2 border border-white rounded-md text-white bg-black disabled:opacity-30"
        >
          ← Previous
        </button>

        <button
          onClick={handleNext}
          disabled={index === questions.length - 1}
          className="flex-1 py-2 border border-white rounded-md text-white bg-black disabled:opacity-30"
        >
          Next →
        </button>
      </div>

      <button
        onClick={() => submit()}
        className="py-2 border border-white rounded-md text-black bg-white"
      >
        Submit
      </button>

      <button
        onClick={handleBackToSelection}
        className="py-2 border border-white rounded-md text-white bg-black"
      >
        ← Back to Questions
      </button>

      <button
        onClick={() => resetAll()}
        className="py-2 border border-white rounded-md text-white bg-black"
      >
        Reset
      </button>

      <div className="mt-auto text-xs text-white/70">
        Shortcuts: 1–4 (options), ←/→ (nav), B (bookmark), F (flag), P (pause)
      </div>
    </aside>
  );
}

function ShortcutsModal() {
  const { showShortcuts, setShowShortcuts } = useTest();
  if (!showShortcuts) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="bg-white text-black rounded-lg p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Keyboard Shortcuts
          </h3>
          <button
            onClick={() => setShowShortcuts(false)}
            className="px-2 py-1 border rounded-md"
          >
            Close
          </button>
        </div>

        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>1–4 — select option</li>
          <li>← / → — previous / next</li>
          <li>B — toggle bookmark</li>
          <li>F — toggle flag</li>
          <li>P — pause / resume</li>
          <li>? — open this help</li>
        </ul>

        <div className="text-right mt-4">
          <button
            onClick={() => setShowShortcuts(false)}
            className="px-4 py-2 bg-black text-white rounded-md border border-white"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

function ResultsScreen() {
  const {
    showResults,
    questions,
    answers,
    downloadResults,
    resetAll,
    setShowShortcuts,
  } = useTest();
  if (!showResults) return null;

  const score = answers.reduce((s, a) => {
    const q = questions.find((qq) => qq.id === a.questionId);
    if (!q || typeof q.answerIndex === "undefined") return s;
    return s + (q.answerIndex === a.selected ? 1 : 0);
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
      <div className="bg-white text-black rounded-lg p-6 w-full max-w-3xl">
        <h2 className="text-2xl font-bold">Results</h2>
        <div className="mt-3">
          <div>
            Score: {score} / {questions.length}
          </div>
          <div className="mt-2">Answered: {answers.length}</div>
        </div>

        <div className="mt-6 flex gap-2">
          <button
            onClick={() => downloadResults()}
            className="px-4 py-2 bg-black text-white rounded-md border border-white"
          >
            Download
          </button>
          <button
            onClick={() => resetAll()}
            className="px-4 py-2 bg-black text-white rounded-md border border-white"
          >
            Restart
          </button>
          <button
            onClick={() => setShowShortcuts(true)}
            className="px-4 py-2 bg-black text-white rounded-md border border-white"
          >
            Shortcuts
          </button>
        </div>
      </div>
    </div>
  );
}

function useKeyboardHandlers() {
  const {
    selectAnswer,
    setIndex,
    toggleBookmark,
    toggleFlag,
    togglePause,
    setShowShortcuts,
    questions,
    index,
  } = useTest();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const active = (document.activeElement?.tagName || "").toLowerCase();
      if (active === "input" || active === "textarea") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (index < questions.length - 1) setIndex(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (index > 0) setIndex(index - 1);
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        selectAnswer(idx);
      } else if (e.key.toLowerCase() === "b") {
        toggleBookmark();
      } else if (e.key.toLowerCase() === "f") {
        toggleFlag();
      } else if (e.key.toLowerCase() === "p") {
        togglePause();
      } else if (e.key === "?") {
        setShowShortcuts(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    selectAnswer,
    setIndex,
    toggleBookmark,
    toggleFlag,
    togglePause,
    setShowShortcuts,
    questions.length,
    index,
  ]);
}

function PracticePageInner() {
  useKeyboardHandlers();

  return (
    <div className="min-h-screen bg-black text-white">
      <HeaderBar />
      <div className="flex">
        <main className="flex-1">
          <QuestionCard />
        </main>
        <RightPanel />
      </div>

      <ShortcutsModal />
      <ResultsScreen />
    </div>
  );
}

// ============= MAIN APP =============
function App() {
  const { selectedQuestionId } = useTest();

  if (selectedQuestionId) {
    return <PracticePageInner />;
  }

  return <QuestionSelectionPage />;
}

export default function Main() {
  return (
    <TestProvider>
      <App />
    </TestProvider>
  );
}
