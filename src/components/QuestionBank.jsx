import React, { useState, useMemo } from 'react';
import { Search, Filter, Code2, CheckCircle2, Circle } from 'lucide-react';

const INITIAL_QUESTIONS = [
  { id: 1, title: 'Two Sum - Hash Table Approach', topic: 'Arrays & Hashing', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Microsoft'], solved: true },
  { id: 2, title: 'Trapping Rain Water', topic: 'Two Pointers', difficulty: 'Hard', companies: ['Google', 'Amazon'], solved: false },
  { id: 3, title: 'Longest Increasing Subsequence (LIS)', topic: 'Dynamic Programming', difficulty: 'Medium', companies: ['Microsoft', 'Flipkart'], solved: true },
  { id: 4, title: 'LRU Cache Design (Doubly Linked List + Map)', topic: 'System Design', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Flipkart'], solved: true },
  { id: 5, title: 'Word Ladder II (Shortest Transformation Sequences)', topic: 'Trees & Graphs', difficulty: 'Hard', companies: ['Amazon', 'Google'], solved: false },
  { id: 6, title: 'Maximum Subarray (Kadane Algorithm)', topic: 'Arrays & Hashing', difficulty: 'Easy', companies: ['Microsoft', 'Amazon'], solved: true },
  { id: 7, title: 'Coin Change 1 - Fewest Coins Combination', topic: 'Dynamic Programming', difficulty: 'Medium', companies: ['Flipkart', 'Amazon'], solved: false },
  { id: 8, title: 'Course Schedule II (Topological Sort / Kahns)', topic: 'Trees & Graphs', difficulty: 'Medium', companies: ['Google', 'Microsoft'], solved: false }
];

export default function QuestionBank() {
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState('all');

  const filteredQuestions = useMemo(() => {
    return INITIAL_QUESTIONS.filter((q) => {
      const matchSearch = q.title.toLowerCase().includes(search.toLowerCase()) || q.topic.toLowerCase().includes(search.toLowerCase());
      const matchDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
      const matchTopic = selectedTopic === 'all' || q.topic === selectedTopic;
      const matchCompany = selectedCompany === 'all' || q.companies.includes(selectedCompany);
      return matchSearch && matchDiff && matchTopic && matchCompany;
    });
  }, [search, selectedDifficulty, selectedTopic, selectedCompany]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white">Coding Wallah Question Bank</h2>
          <p className="text-xs text-slate-400">Curated sheet of 450+ FAANG problems with video editorials and active compiler</p>
        </div>
        <div className="text-xs font-mono text-blue-400">
          Showing {filteredQuestions.length} of {INITIAL_QUESTIONS.length} Problems
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problem title or topic..."
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Topics</option>
          <option value="Arrays & Hashing">Arrays & Hashing</option>
          <option value="Two Pointers">Two Pointers</option>
          <option value="Dynamic Programming">Dynamic Programming</option>
          <option value="Trees & Graphs">Trees & Graphs</option>
          <option value="System Design">System Design</option>
        </select>

        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Companies</option>
          <option value="Google">Google</option>
          <option value="Amazon">Amazon</option>
          <option value="Microsoft">Microsoft</option>
          <option value="Flipkart">Flipkart</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-xs">
        <table className="w-full text-left">
          <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
            <tr>
              <th className="py-3 px-5">Status</th>
              <th className="py-3 px-5">Title</th>
              <th className="py-3 px-5">Topic</th>
              <th className="py-3 px-5">Difficulty</th>
              <th className="py-3 px-5">Company Tags</th>
              <th className="py-3 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {filteredQuestions.map((q) => (
              <tr key={q.id} className="hover:bg-slate-800/40">
                <td className="py-3.5 px-5">
                  {q.solved ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-600" />
                  )}
                </td>
                <td className="py-3.5 px-5 font-semibold text-white hover:text-blue-400 cursor-pointer">
                  {q.title}
                </td>
                <td className="py-3.5 px-5 font-mono text-[11px] text-slate-400">{q.topic}</td>
                <td className="py-3.5 px-5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    q.difficulty === 'Easy'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : q.difficulty === 'Medium'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      : 'bg-red-500/10 text-red-400 border-red-500/30'
                  }`}>
                    {q.difficulty}
                  </span>
                </td>
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {q.companies.map((c) => (
                      <span key={c} className="px-1.5 py-0.5 bg-slate-800 text-[10px] rounded text-slate-300">
                        {c}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button className="px-3 py-1 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white rounded text-[11px] font-medium transition flex items-center gap-1 ml-auto">
                    <span>Solve</span>
                    <Code2 className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
