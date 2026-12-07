import React, { useState } from 'react';
import { Flame, Trophy, Check, Calendar } from 'lucide-react';

export default function StreakTracker({ streakDays = 14 }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-bold text-amber-400 hover:bg-amber-500/20 transition cursor-pointer"
        title="View Daily Streak and Quests"
      >
        <Flame className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
        <span>{streakDays} Days</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl w-full max-w-md overflow-hidden p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <h3 className="text-sm font-bold text-white">Gamified Coding Streak & Quests</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white text-xs">
                ✕
              </button>
            </div>

            <div className="text-center space-y-1">
              <span className="text-4xl font-extrabold text-amber-400 font-mono">{streakDays} DAYS</span>
              <p className="text-xs text-slate-300">Keep going! Complete today's DSA quest to maintain your streak.</p>
            </div>

            {/* Week days visual */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
              {['M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                  <div>{day}</div>
                  <Check className="w-3 h-3 mx-auto mt-1" />
                </div>
              ))}
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-bold animate-pulse">
                <div>Sun</div>
                <Flame className="w-3 h-3 mx-auto mt-1 text-amber-400" />
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <span className="font-bold text-slate-400 uppercase text-[10px]">Active Daily Quests</span>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>Solve 1 Medium Dynamic Programming Problem</span>
                <span className="text-amber-400 font-mono font-bold">+50 XP</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>Spend 45+ minutes on Live Lecture</span>
                <span className="text-amber-400 font-mono font-bold">+25 XP</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
