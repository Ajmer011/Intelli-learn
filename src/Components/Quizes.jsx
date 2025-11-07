import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Attractive One-Question-at-a-Time Coding Quiz
 * - Shows one question at a time (MCQ style, code-focused)
 * - Instant result (True/False) with explanation
 * - Score + progress, animated UI, dark theme
 * - Tailwind + Framer Motion (drop-in)
 */

const QUESTIONS = [
  {
    id: 1,
    title: "What is the output of this JavaScript snippet?",
    snippet: `let a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);`,
    options: ["3", "4", "undefined", "Throws error"],
    correctIndex: 1,
    explanation:
      "Arrays are reference types. 'b' points to the same array as 'a', so pushing to 'b' changes 'a' — length becomes 4.",
  },
  {
    id: 2,
    title: "Which time complexity best describes binary search on a sorted array?",
    snippet: `function bs(a, x){ /* ... */ }`,
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    correctIndex: 1,
    explanation: "Binary search halves the search space each step → O(log n).",
  },
  {
    id: 3,
    title: "In Python, what does this print?",
    snippet: `x = [0, 1, 2]\nprint(x[::-1][0])`,
    options: ["0", "1", "2", "IndexError"],
    correctIndex: 2,
    explanation: "x[::-1] creates a reversed copy: [2,1,0]. First element is 2.",
  },
];

const Progress = ({ current, total }) => {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-neutral-400 mb-1">
        <span>Question {current + 1} / {total}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        />
      </div>
    </div>
  );
};

export default function CodingQuiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const total = QUESTIONS.length;
  const q = QUESTIONS[idx];
  const isCorrect = submitted && picked === q.correctIndex;

  const canSubmit = picked !== null && !submitted;

  const onSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    if (picked === q.correctIndex) setScore((s) => s + 1);
  };

  const onNext = () => {
    if (idx + 1 < total) {
      setIdx(idx + 1);
      setPicked(null);
      setSubmitted(false);
    }
  };

  const onRestart = () => {
    setIdx(0);
    setPicked(null);
    setSubmitted(false);
    setScore(0);
  };

  const finished = useMemo(() => idx === total - 1 && submitted, [idx, total, submitted]);

  return (
    <div className="min-h-screen w-full bg-black text-neutral-100 grid place-items-center p-4">
      <div className="w-full max-w-3xl rounded-3xl bg-neutral-950 ring-1 ring-neutral-800 p-6 md:p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold">Coding Quiz</h1>
            <p className="text-xs text-neutral-400 -mt-0.5">One question at a time</p>
          </div>
          <div className="text-sm text-neutral-400">Score: <span className="text-neutral-100 font-semibold">{score}</span> / {total}</div>
        </div>

        <Progress current={idx} total={total} />

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-6"
          >
            <h2 className="text-lg md:text-xl font-medium mb-3">{q.title}</h2>
            {q.snippet && (
              <pre className="bg-neutral-900 text-neutral-200 text-sm md:text-[15px] rounded-xl p-4 ring-1 ring-neutral-800 overflow-auto">
{q.snippet}
              </pre>
            )}

            <div className="mt-5 grid gap-3">
              {q.options.map((opt, i) => {
                const selected = picked === i;
                const correct = submitted && i === q.correctIndex;
                const wrong = submitted && selected && !correct;
                return (
                  <button
                    key={i}
                    disabled={submitted}
                    onClick={() => setPicked(i)}
                    className={`text-left w-full px-4 py-3 rounded-xl ring-1 transition focus:outline-none focus:ring-emerald-500/40
                      ${selected ? "ring-emerald-500/60 bg-emerald-500/10" : "ring-neutral-800 bg-neutral-900 hover:bg-neutral-900/80"}
                      ${correct ? "!ring-emerald-400 !bg-emerald-500/20" : ""}
                      ${wrong ? "!ring-rose-500 !bg-rose-500/10" : ""}
                    `}
                  >
                    <span className="font-medium">{String.fromCharCode(65 + i)}.</span> {opt}
                  </button>
                );
              })}
            </div>

            {/* Result banner */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`mt-5 rounded-xl p-4 text-sm border
                    ${isCorrect ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300" : "bg-rose-500/10 border-rose-500/40 text-rose-300"}`}
                >
                  <div className="font-semibold">{isCorrect ? "Correct ✅" : "Wrong ❌"}</div>
                  <div className="mt-1 text-neutral-300">{q.explanation}</div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-6 flex items-center gap-3">
              {!submitted ? (
                <button
                  onClick={onSubmit}
                  disabled={!canSubmit}
                  className={`px-5 py-2.5 rounded-xl font-semibold ring-1 transition disabled:opacity-50 disabled:cursor-not-allowed
                    ${canSubmit ? "bg-emerald-500/20 ring-emerald-500/40 text-emerald-300 hover:ring-emerald-400/60" : "bg-neutral-900 ring-neutral-800"}`}
                >
                  Submit
                </button>
              ) : idx + 1 < total ? (
                <button
                  onClick={onNext}
                  className="px-5 py-2.5 rounded-xl font-semibold bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={onRestart}
                  className="px-5 py-2.5 rounded-xl font-semibold bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700"
                >
                  See Result & Restart
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Final summary (overlay) */}
        <AnimatePresence>
          {finished && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm grid place-items-center p-4 z-20"
            >
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                className="w-full max-w-md rounded-3xl bg-neutral-950 ring-1 ring-neutral-800 p-6 text-center"
              >
                <div className="text-2xl font-semibold">Quiz Finished</div>
                <div className="mt-2 text-neutral-300">Your score</div>
                <div className="text-5xl font-bold mt-2">{score} / {total}</div>
                <button
                  onClick={onRestart}
                  className="mt-6 px-5 py-2.5 rounded-xl font-semibold bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700"
                >
                  Restart Quiz
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
