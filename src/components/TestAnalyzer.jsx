import React, { useState } from 'react';
import { Play, TrendingUp, Award, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

export default function TestAnalyzer() {
  const [activeTab, setActiveTab] = useState('overview');

  const mockTestHistory = [
    { id: 1, title: 'Google SWE OA #4 (Graph & DP)', date: '08 Oct 2026', score: 88, max: 100, accuracy: 91, status: 'Passed' },
    { id: 2, title: 'Amazon SDE-1 Assessment Drill', date: '04 Oct 2026', score: 92, max: 100, accuracy: 95, status: 'Passed' },
    { id: 3, title: 'Microsoft Core OS & Concurrency', date: '29 Sep 2026', score: 74, max: 100, accuracy: 76, status: 'Needs Review' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white">Test Portal & AI Performance Analyzer</h2>
          <p className="text-xs text-slate-400">Deep telemetry reports on Speed, Accuracy, and Conceptual Knowledge Gaps</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg flex items-center gap-2">
          <Play className="w-3.5 h-3.5" /> Start Active Mock Test
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400">Total Attempts</span>
          <div className="text-2xl font-bold text-white mt-1">24 Tests</div>
          <span className="text-[11px] text-emerald-400 mt-2 block flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +4 this week
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400">Mean Accuracy</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">84.2%</div>
          <span className="text-[11px] text-slate-400 mt-2 block">Top 8th percentile</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400">Avg Speed per Question</span>
          <div className="text-2xl font-bold text-blue-400 mt-1">1m 18s</div>
          <span className="text-[11px] text-emerald-400 mt-2 block flex items-center gap-1">
            <Zap className="w-3 h-3" /> 15% faster
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400">Predicted Rank</span>
          <div className="text-2xl font-bold text-amber-400 mt-1">AIR #94</div>
          <span className="text-[11px] text-slate-400 mt-2 block flex items-center gap-1">
            <Award className="w-3 h-3" /> FAANG Qualified
          </span>
        </div>
      </div>

      {/* Topic Weakness Diagnosis */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-white">AI Diagnostic Insight: Conceptual Bottlenecks</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
              <AlertCircle className="w-4 h-4" /> Bitmask DP & Trie
            </div>
            <p className="text-slate-300">Accuracy is 42%. Time taken is 4m 10s per problem. Recommended: Revise Lecture 19 & 20.</p>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex items-center gap-2 text-amber-400 font-bold mb-1">
              <AlertCircle className="w-4 h-4" /> OS Concurrency & Deadlocks
            </div>
            <p className="text-slate-300">Accuracy is 68%. Review Banker's Algorithm and Reader-Writer mutex synchronization.</p>
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
              <CheckCircle2 className="w-4 h-4" /> Graph BFS/DFS & Two Pointers
            </div>
            <p className="text-slate-300">Accuracy is 98%. Flawless mastery. You are ready for hard-level company rounds.</p>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-xs">
        <div className="px-5 py-3 border-b border-slate-800 font-bold text-white">
          Proctored Mock Test History
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px]">
              <tr>
                <th className="py-3 px-5">Test Title</th>
                <th className="py-3 px-5">Date</th>
                <th className="py-3 px-5">Score</th>
                <th className="py-3 px-5">Accuracy</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {mockTestHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/40">
                  <td className="py-3.5 px-5 font-semibold text-white">{item.title}</td>
                  <td className="py-3.5 px-5">{item.date}</td>
                  <td className="py-3.5 px-5 font-mono text-emerald-400">{item.score} / {item.max}</td>
                  <td className="py-3.5 px-5">{item.accuracy}%</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.status === 'Passed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button className="text-blue-400 hover:text-blue-300 font-semibold">
                      View Editorial &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
