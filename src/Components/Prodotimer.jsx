import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Full Dark Pomodoro Timer (No scroll, full viewport)
 * - Modes: Focus / Short / Long
 * - Start / Pause / Reset
 * - Keyboard: Space (start/pause), R (reset), F/S/L (switch), ↑/↓ ±15s
 * - Circular progress, subtle sounds, localStorage persistence
 * - Tailwind + Framer Motion
 */

const DEFAULTS = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const MODES = [
  { key: "focus", label: "Focus" },
  { key: "short", label: "Short" },
  { key: "long", label: "Long" },
];

function formatTime(sec) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);
  return [state, setState];
}

function useBeep() {
  const ctxRef = useRef(null);
  const ensure = () => {
    if (!ctxRef.current)
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    return ctxRef.current;
  };
  const beep = (freq = 880, duration = 0.12) => {
    try {
      const ctx = ensure();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.0025; // subtle
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => osc.stop(), duration * 1000);
    } catch {}
  };
  const chime = () => {
    beep(660, 0.1);
    setTimeout(() => beep(880, 0.18), 120);
  };
  return { beep, chime };
}

function ModeBadge({ active }) {
  return (
    <span
      className={`inline-block h-2 w-2 rounded-full mr-2 ${
        active ? "bg-emerald-400" : "bg-neutral-600"
      }`}
    />
  );
}

function CircleTimer({ percent, children }) {
  const size = 340;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = c * (percent / 100);

  return (
    <div className="relative inline-block">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          stroke="currentColor"
          className="text-neutral-800"
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          strokeLinecap="round"
          stroke="currentColor"
          className="text-emerald-400 drop-shadow-[0_0_14px_rgba(52,211,153,0.35)]"
          fill="none"
          initial={{ strokeDasharray: `0 ${c}` }}
          animate={{ strokeDasharray: `${dash} ${c}` }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export default function PomodoroApp() {
  const { chime, beep } = useBeep();

  const [durations, setDurations] = useLocalStorage("pm_durations", DEFAULTS);
  const [mode, setMode] = useLocalStorage("pm_mode", "focus");
  const [isRunning, setIsRunning] = useLocalStorage("pm_running", false);
  const [autoStartNext, setAutoStartNext] = useLocalStorage("pm_autonext", true);
  const [completed, setCompleted] = useLocalStorage("pm_completed", 0);

  const [timeLeft, setTimeLeft] = useLocalStorage(
    "pm_timeleft",
    durations[mode] ?? DEFAULTS[mode]
  );

  // keep time in sync when mode/duration changes
  useEffect(() => {
    setTimeLeft((prev) => {
      const total = durations[mode] ?? DEFAULTS[mode];
      return Math.min(prev, total);
    });
  }, [mode, durations, setTimeLeft]);

  // page title
  useEffect(() => {
    const label = MODES.find((m) => m.key === mode)?.label || "Pomodoro";
    document.title = `${formatTime(timeLeft)} • ${label}`;
  }, [timeLeft, mode]);

  // timer engine
  const tickRef = useRef(null);
  useEffect(() => {
    if (!isRunning) {
      if (tickRef.current) {
        clearInterval(tickRef.current);
        tickRef.current = null;
      }
      return;
    }
    tickRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(tickRef.current);
          tickRef.current = null;
          setIsRunning(false);
          setCompleted((c) => c + (mode === "focus" ? 1 : 0));
          chime();
          if (autoStartNext) {
            const next = mode === "focus" ? "short" : "focus";
            setTimeout(() => handleSwitchMode(next, true), 450);
          }
          return 0;
        }
        if (prev % 60 === 0) beep(440, 0.04); // subtle minute tick
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, mode, autoStartNext]);

  const totalForMode = durations[mode] ?? DEFAULTS[mode];
  const percent = useMemo(
    () => (1 - timeLeft / totalForMode) * 100,
    [timeLeft, totalForMode]
  );

  const handleSwitchMode = (nextMode, autostart = false) => {
    setMode(nextMode);
    const total = durations[nextMode] ?? DEFAULTS[nextMode];
    setTimeLeft(total);
    setIsRunning(!!autostart);
  };

  const handleStartPause = () => setIsRunning((r) => !r);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(durations[mode] ?? DEFAULTS[mode]);
  };

  const adjustTime = (delta) => {
    setTimeLeft((t) => Math.max(0, Math.min(t + delta, durations[mode])));
  };

  // keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.code === "Space") {
        e.preventDefault();
        handleStartPause();
      } else if (e.key.toLowerCase() === "r") {
        handleReset();
      } else if (e.key.toLowerCase() === "f") {
        handleSwitchMode("focus");
      } else if (e.key.toLowerCase() === "s") {
        handleSwitchMode("short");
      } else if (e.key.toLowerCase() === "l") {
        handleSwitchMode("long");
      } else if (e.key === "ArrowUp") {
        adjustTime(15);
      } else if (e.key === "ArrowDown") {
        adjustTime(-15);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const [openSettings, setOpenSettings] = useState(false);

  const updateDuration = (key, minutes) => {
    const secs = Math.max(1, Math.round(minutes)) * 60;
    setDurations((d) => ({ ...d, [key]: secs }));
    if (key === mode) setTimeLeft(secs);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-black text-neutral-100 select-none">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <motion.div
          className="absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl bg-emerald-600/20"
          animate={{ x: [0, 60, -40, 0], y: [0, -30, 50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full blur-3xl bg-fuchsia-600/10"
          animate={{ x: [0, -40, 40, 0], y: [0, 30, -40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 h-full grid grid-rows-[auto_1fr_auto] p-5 md:p-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-xl bg-neutral-900 ring-1 ring-neutral-800">
              <span className="text-lg">⏱️</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-semibold tracking-tight">Pomodoro</h1>
              <p className="text-xs text-neutral-400 -mt-0.5">Stay sharp. Stay steady.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={() => setOpenSettings(true)}
              className="px-3 py-2 rounded-xl bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700 transition"
            >
              ⚙️ <span className="sr-only">Settings</span>
            </button>
          </div>
        </header>

        {/* Center Timer */}
        <main className="flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Mode Pills */}
            <div className="flex gap-2 bg-neutral-900/60 ring-1 ring-neutral-800 p-1 rounded-2xl">
              {MODES.map((m) => (
                <button
                  key={m.key}
                  onClick={() => handleSwitchMode(m.key)}
                  className={`px-4 py-2 rounded-xl text-sm md:text-base transition ${
                    mode === m.key
                      ? "bg-neutral-800 text-emerald-300"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  <ModeBadge active={mode === m.key} />
                  {m.label}
                </button>
              ))}
            </div>

            {/* Circular Timer */}
            <CircleTimer percent={percent}>
              <div className="text-center">
                <div className="text-neutral-400 text-sm tracking-wide mb-1">
                  {MODES.find((m) => m.key === mode)?.label}
                </div>
                <div className="font-semibold tabular-nums leading-none text-[64px] md:text-[92px]">
                  {formatTime(timeLeft)}
                </div>
                <div className="text-xs mt-2 text-neutral-500">
                  {Math.round(percent)}% done
                </div>
              </div>
            </CircleTimer>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleStartPause}
                className={`px-6 md:px-8 py-3 rounded-2xl font-semibold ring-1 transition shadow-sm ${
                  isRunning
                    ? "bg-neutral-900 ring-neutral-800 hover:ring-neutral-700"
                    : "bg-emerald-500/20 ring-emerald-500/40 hover:ring-emerald-400/60 text-emerald-300"
                }`}
              >
                {isRunning ? "Pause" : "Start"}
              </button>
              <button
                onClick={handleReset}
                className="px-5 py-3 rounded-2xl font-medium bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700"
              >
                Reset
              </button>
            </div>

            {/* Toggle */}
            <label className="flex items-center gap-3 text-sm text-neutral-300">
              <input
                type="checkbox"
                className="accent-emerald-400"
                checked={autoStartNext}
                onChange={(e) => setAutoStartNext(e.target.checked)}
              />
              Auto-start next session
            </label>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="flex items-center justify-between text-xs md:text-sm text-neutral-400">
          <div>
            Completed Pomodoros:{" "}
            <span className="text-neutral-200 font-medium">{completed}</span>
          </div>
          <div className="hidden md:block">
            Shortcuts: Space ▶︎/⏸, R reset, F/S/L switch, ↑/↓ ±15s
          </div>
        </footer>
      </div>

      {/* Settings Drawer */}
      <AnimatePresence>
        {openSettings && (
          <motion.div
            className="fixed inset-0 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpenSettings(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-2xl rounded-t-3xl bg-neutral-950 ring-1 ring-neutral-800 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Settings</h3>
                <button
                  onClick={() => setOpenSettings(false)}
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MODES.map((m) => (
                  <div
                    key={m.key}
                    className="bg-neutral-900/50 ring-1 ring-neutral-800 rounded-2xl p-4"
                  >
                    <div className="text-sm text-neutral-400 mb-1">
                      {m.label} length
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={180}
                        value={Math.round(
                          (durations[m.key] ?? DEFAULTS[m.key]) / 60
                        )}
                        onChange={(e) =>
                          updateDuration(m.key, Number(e.target.value || 1))
                        }
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 outline-none focus:border-neutral-600"
                      />
                      <span className="text-neutral-400">min</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => {
                    setDurations(DEFAULTS);
                    setMode("focus");
                    setTimeLeft(DEFAULTS.focus);
                  }}
                  className="px-4 py-2 rounded-xl bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-700"
                >
                  Reset to defaults
                </button>
                <div className="text-xs text-neutral-500">
                  Your preferences are saved locally.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
