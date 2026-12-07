import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle } from 'lucide-react';

export default function AttendanceTracker({ studentId = "STU-2026-99" }) {
  const [secondsSpent, setSecondsSpent] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    // 1. Tick every second locally
    const interval = setInterval(() => {
      setSecondsSpent(prev => prev + 1);
    }, 1000);

    // 2. Periodic sync with backend heartbeat API every 60 seconds
    const syncInterval = setInterval(async () => {
      try {
        setIsSyncing(true);
        // In real backend: await fetch('/api/v1/attendance/heartbeat', { method: 'POST', body: JSON.stringify({ studentId, secondsIncrement: 60 }) });
        setTimeout(() => setIsSyncing(false), 800);
      } catch (err) {
        console.error("Attendance sync failed", err);
      }
    }, 60000);

    return () => {
      clearInterval(interval);
      clearInterval(syncInterval);
    };
  }, [studentId]);

  const formatTime = (totalSecs) => {
    const hours = Math.floor(totalSecs / 3600);
    const minutes = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const attendanceThresholdMet = secondsSpent >= 3600; // 1 hour counts as present

  return (
    <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs font-mono">
      <div className="relative flex items-center justify-center">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative" />
      </div>

      <div className="flex items-center gap-1.5 text-slate-300">
        <Clock className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-white font-bold">{formatTime(secondsSpent)}</span>
      </div>

      <span className="text-slate-500">|</span>

      <div className="flex items-center gap-1">
        {attendanceThresholdMet ? (
          <span className="text-emerald-400 flex items-center gap-1 font-semibold text-[11px]">
            <CheckCircle className="w-3.5 h-3.5" /> Present Marked
          </span>
        ) : (
          <span className="text-amber-400 text-[11px]">
            {Math.max(0, 60 - Math.floor(secondsSpent / 60))}m to Present
          </span>
        )}
      </div>

      {isSyncing && (
        <span className="text-[10px] text-brand-400 font-sans italic animate-pulse">
          Syncing...
        </span>
      )}
    </div>
  );
}
