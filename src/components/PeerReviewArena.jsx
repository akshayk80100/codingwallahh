import React, { useState } from 'react';
import { GitPullRequest, Swords, MessageSquare, ThumbsUp, Coins, Award } from 'lucide-react';

export default function PeerReviewArena() {
  const [reviews] = useState([
    {
      id: 1,
      author: 'Rahul Kumar',
      lang: 'Python 3',
      title: 'LRU Cache: Need help fixing TLE on LeetCode testcase 21',
      codeSnippet: `class LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.cache = {} # Needs Doubly Linked List optimization`,
      bounty: 25,
      comments: 3,
      likes: 7
    },
    {
      id: 2,
      author: 'Pooja Sharma',
      lang: 'TypeScript / Node',
      title: 'WebSocket race condition in real-time chat room',
      codeSnippet: `useEffect(() => {\n    socket.on('message', (msg) => {\n        setMessages(prev => [...prev, msg]);\n    });\n}, []);`,
      bounty: 40,
      comments: 5,
      likes: 14
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white">P2P Code Review Arena</h2>
            <span className="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded font-bold">
              INNOVATIVE
            </span>
          </div>
          <p className="text-xs text-slate-400">Review peer code, catch memory leaks, and earn Wallah Karma Coins</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center gap-2">
          <GitPullRequest className="w-3.5 h-3.5" /> Submit Code for Review
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{r.author}</h4>
                  <span className="text-[10px] text-slate-400">{r.lang}</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-xs font-mono">
                  <Coins className="w-3.5 h-3.5" /> +{r.bounty} Coins
                </div>
              </div>

              <p className="text-xs font-medium text-slate-200">{r.title}</p>

              <pre className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 overflow-x-auto">
                {r.codeSnippet}
              </pre>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" /> {r.comments} Reviews
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5 text-blue-400" /> {r.likes} Helpful
                  </span>
                </div>
                <button className="text-emerald-400 hover:text-emerald-300 font-semibold">
                  Review Code &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 1v1 Arena & Ranking */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-indigo-950 to-slate-900 border border-indigo-500/30 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Swords className="w-4 h-4 text-amber-400" /> Live 1v1 Speed Code Duel
            </div>
            <p className="text-xs text-slate-300">
              Go head-to-head with another student in a 15-minute DSA duel. Test cases are evaluated in real-time.
            </p>
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition">
              Find Opponent Match
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 text-xs">
            <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400" /> Peer Karma Leaderboard
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span>1. Aniket Verma</span>
                <span className="font-mono text-emerald-400 font-bold">1,240 XP</span>
              </div>
              <div className="flex items-center justify-between">
                <span>2. Sneha Reddy</span>
                <span className="font-mono text-emerald-400 font-bold">980 XP</span>
              </div>
              <div className="flex items-center justify-between text-white font-bold">
                <span>3. Aman Gupta (You)</span>
                <span className="font-mono text-emerald-400">760 XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
