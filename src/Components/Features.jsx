import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const features = [
  { title: "Mission-Based Learning Journeys", icon: "🚀" },
  { title: "Collaborative Study Rooms", icon: "👥" },
  { title: "Interactive Concept Builder", icon: "🧩" },
  { title: "Timeboxing Planner (Pomodoro++ Edition)", icon: "⏱️" },
  { title: "Smart Topic Roadmaps", icon: "🗺️" },
  { title: "Notebook 2.0 (Hyperlinked Notes)", icon: "📒" },
  { title: "Mood-Based Study Mode", icon: "🎧" },
  { title: "Concept Challenge Arena", icon: "🏟️" },
  { title: "Learning Streak Tree", icon: "🌳" },
  { title: "Learning Journal", icon: "📝" },
  { title: "Micro-Certifications", icon: "🏅" },
  { title: "Concept Battle Mode", icon: "⚔️" },
  { title: "Offline Knowledge Cache", icon: "📦" },
  { title: "Focus Lock Mode", icon: "🔒" },
  { title: "Peer Mentorship Corner", icon: "🤝" },
];

// pad to exactly 16 cells (4x4)
const ITEMS_PER_ROW = 4;
const TOTAL_ROWS = 4;
const TOTAL_CELLS = ITEMS_PER_ROW * TOTAL_ROWS;
const padded = [...features];
while (padded.length < TOTAL_CELLS) padded.push(null);

export default function FeatureFlashcards4x4() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex justify-center items-center p-6">
      {/* 4 columns on md+; 2 on small screens for usability */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 w-full max-w-6xl">

        {padded.map((f, i) =>
          f ? (
            <motion.button
              key={f.title}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate(`/feature/${i}`)}
              className="
                group relative overflow-hidden cursor-pointer
                rounded-2xl p-4 text-left
                backdrop-blur-xl bg-white/8
                border border-white/15 hover:border-white/35
                shadow-[0_4px_22px_rgba(120,70,255,0.35)]
                hover:shadow-[0_8px_34px_rgba(150,80,255,0.55)]
                transition-all duration-300
                text-white
              "
            >
              {/* shine sweep */}
              <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 rotate-12 opacity-0 group-hover:opacity-100"
                   style={{background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)",transition:"transform 700ms ease, opacity 300ms ease",transform:"translateX(-20%)"}} />
              <style>{`.group:hover > div:first-child{ transform: translateX(220%); }`}</style>

              <div className="flex items-center gap-3">
                <div className="grid place-items-center h-10 w-10 shrink-0 rounded-xl
                                bg-gradient-to-br from-fuchsia-500/30 to-indigo-500/30
                                border border-white/10
                                shadow-[0_0_18px_rgba(168,85,247,0.35)]
                                group-hover:shadow-[0_0_26px_rgba(168,85,247,0.6)]
                                transition-all">
                  <span className="text-xl">{f.icon}</span>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold leading-snug line-clamp-2">{f.title}</h4>
                  <p className="text-[10px] text-white/60 mt-0.5">Tap to open →</p>
                </div>
              </div>
            </motion.button>
          ) : (
            // invisible placeholder to keep 4x4 structure
            <div key={`ph-${i}`} className="rounded-2xl p-4 opacity-0 pointer-events-none" />
          )
        )}

      </div>
    </div>
  );
}
