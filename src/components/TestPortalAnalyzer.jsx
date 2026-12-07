import React, { useState, useEffect } from 'react';
import { 
  Clock, CheckCircle, Bookmark, ArrowRight, ArrowLeft, 
  Flag, Award, Zap, AlertTriangle, BarChart3, ChevronDown, 
  RotateCcw, Download, ShieldCheck, Check, X 
} from 'lucide-react';

const QUESTIONS_DATA = [
  {
    id: 1,
    topic: "Dynamic Programming",
    prompt: "What is the space-optimized auxiliary space complexity for the 0/1 Knapsack problem using a 1D array state transition?",
    code: `for (int i = 0; i < n; i++) {\n    for (int w = W; w >= weight[i]; w--) {\n        dp[w] = max(dp[w], value[i] + dp[w - weight[i]]);\n    }\n}`,
    options: [
      { key: "A", text: "O(W) where W is the total Knapsack capacity" },
      { key: "B", text: "O(N * W) where N is items and W is capacity" },
      { key: "C", text: "O(N) where N is the number of items" },
      { key: "D", text: "O(1) auxiliary space" }
    ],
    correct: "A",
    benchmarkSecs: 60,
    editorial: "Iterating capacity backwards prevents using values computed in the current iteration, dropping space from O(N*W) to O(W)."
  },
  {
    id: 2,
    topic: "Trees & Graphs",
    prompt: "In a connected undirected graph with V vertices and E edges, what is the exact number of edges in a Minimum Spanning Tree (MST)?",
    options: [
      { key: "A", text: "V edges" },
      { key: "B", text: "V - 1 edges" },
      { key: "C", text: "E - 1 edges" },
      { key: "D", text: "2 * V - 1 edges" }
    ],
    correct: "B",
    benchmarkSecs: 45,
    editorial: "A tree connecting V vertices without cycles must contain exactly V - 1 edges."
  },
  {
    id: 3,
    topic: "Operating Systems",
    prompt: "Which of the following is NOT one of Coffman's four conditions for deadlock?",
    options: [
      { key: "A", text: "Mutual Exclusion" },
      { key: "B", text: "Hold and Wait" },
      { key: "C", text: "Preemption Allowed" },
      { key: "D", text: "Circular Wait" }
    ],
    correct: "C",
    benchmarkSecs: 40,
    editorial: "Coffman's conditions specify 'No Preemption'. If preemption is allowed, deadlocks cannot persist."
  },
  {
    id: 4,
    topic: "Arrays & Two Pointers",
    prompt: "What is the worst-case time complexity of Kadane's algorithm for Maximum Subarray Sum?",
    code: `int maxSubArray(vector<int>& nums) {\n    int cur = 0, best = INT_MIN;\n    for (int x : nums) {\n        cur = max(x, cur + x);\n        best = max(best, cur);\n    }\n    return best;\n}`,
    options: [
      { key: "A", text: "O(N log N)" },
      { key: "B", text: "O(N) linear time" },
      { key: "C", text: "O(N^2)" },
      { key: "D", text: "O(log N)" }
    ],
    correct: "B",
    benchmarkSecs: 50,
    editorial: "Kadane's algorithm visits each element of the array once, yielding O(N) time and O(1) space."
  },
  {
    id: 5,
    topic: "System Design",
    prompt: "Which architectural strategy evenly partitions keys across distributed cache instances with minimal reassignment during node churn?",
    options: [
      { key: "A", text: "Round Robin DNS" },
      { key: "B", text: "Consistent Hashing with Virtual Nodes" },
      { key: "C", text: "Two-Phase Commit (2PC)" },
      { key: "D", text: "Master-Slave Async Replication" }
    ],
    correct: "B",
    benchmarkSecs: 65,
    editorial: "Consistent Hashing limits key migrations to K/N keys when a server joins or drops out."
  }
];

export default function TestPortalAnalyzer() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  
  // State per question: selectedOption, status, timeSpentSecs
  const [studentAnswers, setStudentAnswers] = useState(
    QUESTIONS_DATA.map(() => ({
      selectedOption: null,
      status: 'not_visited', // 'answered' | 'marked' | 'answered_marked' | 'not_visited'
      timeSpentSecs: 0
    }))
  );

  const [timeLeftSecs, setTimeLeftSecs] = useState(15 * 60); // 15 mins countdown
  const [openEditorialIdx, setOpenEditorialIdx] = useState(null);

  // 1. Live Countdown Timer & Per-Question Pacing Tracker
  useEffect(() => {
    if (testSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeftSecs(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setTestSubmitted(true);
          return 0;
        }
        return prev - 1;
      });

      // Increment time spent on current question
      setStudentAnswers(prev => {
        const copy = [...prev];
        copy[currentIdx] = {
          ...copy[currentIdx],
          timeSpentSecs: copy[currentIdx].timeSpentSecs + 1
        };
        return copy;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIdx, testSubmitted]);

  // Option selection
  const handleSelectOption = (key) => {
    setStudentAnswers(prev => {
      const copy = [...prev];
      copy[currentIdx] = { ...copy[currentIdx], selectedOption: key };
      return copy;
    });
  };

  const clearResponse = () => {
    setStudentAnswers(prev => {
      const copy = [...prev];
      copy[currentIdx] = { 
        ...copy[currentIdx], 
        selectedOption: null,
        status: copy[currentIdx].status === 'answered_marked' ? 'marked' : 'not_visited'
      };
      return copy;
    });
  };

  const handleSaveAndNext = () => {
    setStudentAnswers(prev => {
      const copy = [...prev];
      const curr = copy[currentIdx];
      if (curr.selectedOption) {
        curr.status = (curr.status === 'marked' || curr.status === 'answered_marked') 
          ? 'answered_marked' 
          : 'answered';
      }
      return copy;
    });

    if (currentIdx < QUESTIONS_DATA.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsSubmitModalOpen(true);
    }
  };

  const handleMarkReviewAndNext = () => {
    setStudentAnswers(prev => {
      const copy = [...prev];
      const curr = copy[currentIdx];
      curr.status = curr.selectedOption ? 'answered_marked' : 'marked';
      return copy;
    });

    if (currentIdx < QUESTIONS_DATA.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsSubmitModalOpen(true);
    }
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Status Counts for Palette
  const answeredCount = studentAnswers.filter(s => s.status === 'answered' || s.status === 'answered_marked').length;
  const markedCount = studentAnswers.filter(s => s.status === 'marked').length;
  const ansMarkedCount = studentAnswers.filter(s => s.status === 'answered_marked').length;
  const notVisitedCount = studentAnswers.filter(s => s.status === 'not_visited').length;

  // Analytics Computation
  const currentQ = QUESTIONS_DATA[currentIdx];
  const currentAnsState = studentAnswers[currentIdx];

  const totalQuestions = QUESTIONS_DATA.length;
  const correctCount = studentAnswers.filter((a, i) => a.selectedOption === QUESTIONS_DATA[i].correct).length;
  const attemptedCount = studentAnswers.filter(a => a.selectedOption !== null).length;
  const incorrectCount = attemptedCount - correctCount;
  const accuracyPct = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
  const totalScore = (correctCount * 4) - (incorrectCount * 1);
  const totalTimeSpent = studentAnswers.reduce((acc, curr) => acc + curr.timeSpentSecs, 0);

  // Group topics for weak-topic breakdown
  const topicStats = {};
  QUESTIONS_DATA.forEach((q, idx) => {
    const isCorrect = studentAnswers[idx].selectedOption === q.correct;
    if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, correct: 0, time: 0 };
    topicStats[q.topic].total += 1;
    if (isCorrect) topicStats[q.topic].correct += 1;
    topicStats[q.topic].time += studentAnswers[idx].timeSpentSecs;
  });

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans flex flex-col">
      {/* Top Header */}
      <header class="bg-[#111827] border-b border-slate-800 px-6 py-3 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20">
            CW
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-white">CODING<span className="text-blue-500">WALLAH</span></span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                testSubmitted ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'
              }`}>
                {testSubmitted ? 'ANALYZER REPORT' : 'PROCTORED ASSESSMENT'}
              </span>
            </div>
            <p className="text-xs text-slate-400">National Mock Assessment: DSA & Core CS</p>
          </div>
        </div>

        {!testSubmitted && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-emerald-400">
              <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>{formatTimer(timeLeftSecs)}</span>
            </div>
            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg shadow-lg shadow-red-600/30 transition flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" /> Submit Test
            </button>
          </div>
        )}
      </header>

      {/* VIEW 1: LIVE TEST PORTAL */}
      {!testSubmitted ? (
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Question Box (8 cols) */}
          <div className="lg:col-span-8 bg-[#111827] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30 font-mono text-xs font-bold">
                    Question {currentIdx + 1} of {totalQuestions}
                  </span>
                  <span className="text-xs text-slate-400 font-mono bg-slate-800 px-2 py-0.5 rounded">
                    {currentQ.topic}
                  </span>
                </div>
                <div className="text-xs font-mono text-emerald-400">+4 Marks / -1 Neg</div>
              </div>

              <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed mb-4">
                {currentQ.prompt}
              </p>

              {currentQ.code && (
                <pre className="bg-[#0b0f19] border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-slate-200 overflow-x-auto mb-4">
                  <code>{currentQ.code}</code>
                </pre>
              )}

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map(opt => {
                  const isChecked = currentAnsState.selectedOption === opt.key;
                  return (
                    <label
                      key={opt.key}
                      onClick={() => handleSelectOption(opt.key)}
                      className={`flex items-center gap-3.5 p-3.5 rounded-xl border cursor-pointer transition ${
                        isChecked 
                          ? 'bg-blue-600/15 border-blue-500 text-white' 
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isChecked ? 'border-blue-500 bg-blue-600' : 'border-slate-600'
                      }`}>
                        {isChecked && <span className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span className="font-mono font-bold text-xs text-blue-400">{opt.key}.</span>
                      <span className="text-xs sm:text-sm font-medium">{opt.text}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx(currentIdx - 1)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 disabled:opacity-40"
                >
                  <ArrowLeft className="w-3.5 h-3.5 inline mr-1" /> Previous
                </button>
                <button
                  onClick={clearResponse}
                  className="px-3 py-2 text-slate-400 hover:text-white text-xs font-medium"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleMarkReviewAndNext}
                  className="px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-xl"
                >
                  <Bookmark className="w-3.5 h-3.5 inline mr-1" /> Mark for Review & Next
                </button>
                <button
                  onClick={handleSaveAndNext}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30"
                >
                  Save & Next <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Question Palette (4 cols) */}
          <div className="lg:col-span-4 bg-[#111827] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Question Palette</h3>
                <span className="text-xs font-mono text-slate-400">{totalQuestions} Questions</span>
              </div>

              {/* Status Legend */}
              <div className="grid grid-cols-2 gap-2 text-[11px] mb-5 p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-emerald-500" />
                  <span>Answered ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-amber-500" />
                  <span>Marked ({markedCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-purple-600" />
                  <span>Ans & Marked ({ansMarkedCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-slate-700" />
                  <span>Not Visited ({notVisitedCount})</span>
                </div>
              </div>

              {/* Grid of question buttons */}
              <div className="grid grid-cols-4 gap-2.5">
                {QUESTIONS_DATA.map((_, idx) => {
                  const s = studentAnswers[idx];
                  const isCurrent = idx === currentIdx;

                  let bgClass = "bg-slate-800 text-slate-400 border border-slate-700";
                  if (s.status === 'answered') bgClass = "bg-emerald-600 text-white border-emerald-500 font-bold";
                  if (s.status === 'marked') bgClass = "bg-amber-500 text-black border-amber-400 font-bold";
                  if (s.status === 'answered_marked') bgClass = "bg-purple-600 text-white border-purple-500 font-bold";

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-xl flex items-center justify-center font-mono text-xs transition ${bgClass} ${
                        isCurrent ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Full-screen AI proctoring active. Responses auto-synced.</span>
            </div>
          </div>
        </main>
      ) : (
        /* VIEW 2: POST-TEST ANALYZER PAGE */
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
          {/* Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <CheckCircle className="w-3.5 h-3.5" /> Performance Report Ready
              </span>
              <h2 className="text-2xl font-extrabold text-white">Coding Wallah Test Analyzer</h2>
              <p className="text-xs text-slate-400">Cognitive pacing, accuracy percentages, and topic-wise strengths.</p>
            </div>
            <div className="flex gap-2.5">
              <button 
                onClick={() => setTestSubmitted(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Test
              </button>
            </div>
          </div>

          {/* Metric KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#111827] border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Final Score</span>
              <div className="text-3xl font-extrabold text-white font-mono mt-1">{totalScore} / {totalQuestions * 4}</div>
              <span className="text-[11px] text-emerald-400 mt-2 block font-semibold">+4 Correct / -1 Neg</span>
            </div>
            <div className="bg-[#111827] border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Accuracy</span>
              <div className="text-3xl font-extrabold text-emerald-400 font-mono mt-1">{accuracyPct}%</div>
              <span className="text-[11px] text-slate-400 mt-2 block">{correctCount} Correct / {incorrectCount} Incorrect</span>
            </div>
            <div className="bg-[#111827] border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">Avg Speed / Q</span>
              <div className="text-3xl font-extrabold text-blue-400 font-mono mt-1">
                {Math.round(totalTimeSpent / totalQuestions)}s
              </div>
              <span className="text-[11px] text-emerald-400 mt-2 block">Benchmark: 55s</span>
            </div>
            <div className="bg-[#111827] border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-medium">National Rank</span>
              <div className="text-3xl font-extrabold text-amber-400 font-mono mt-1">AIR #48</div>
              <span className="text-[11px] text-amber-400/80 mt-2 block">Top 99.2 Percentile</span>
            </div>
          </div>

          {/* Topic-Wise Weakness Bars & Pacing Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weak-Topic Breakdown */}
            <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-blue-400" /> Topic Accuracy Breakdown
                </h3>
                <span className="text-[10px] text-slate-500">Target: 80%+</span>
              </div>
              <div className="space-y-3">
                {Object.keys(topicStats).map((topic) => {
                  const stat = topicStats[topic];
                  const acc = Math.round((stat.correct / stat.total) * 100);
                  const isWeak = acc < 80;
                  return (
                    <div key={topic} className="space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-200">{topic}</span>
                        <span className={`font-mono font-bold ${isWeak ? 'text-red-400' : 'text-emerald-400'}`}>
                          {acc}% ({stat.correct}/{stat.total})
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${isWeak ? 'bg-red-500' : 'bg-emerald-500'}`}
                          style={{ width: `${acc}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Time Spent per Question */}
            <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" /> Time Spent per Question vs Target
              </h3>
              <div className="space-y-2.5 text-xs">
                {QUESTIONS_DATA.map((q, idx) => {
                  const spent = studentAnswers[idx].timeSpentSecs;
                  const isFast = spent <= q.benchmarkSecs;
                  return (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800/80">
                      <span className="font-mono text-slate-300">Q{idx + 1}: {q.topic}</span>
                      <div className="flex items-center gap-3 font-mono">
                        <span className={isFast ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>{spent}s</span>
                        <span className="text-slate-500 text-[10px]">Bench: {q.benchmarkSecs}s</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Solutions & Editorial Review Table */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden text-xs">
            <div className="px-6 py-4 border-b border-slate-800 font-bold text-white">
              Question-by-Question Solution & Editorial Review
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px]">
                  <tr>
                    <th className="py-3 px-5">Q#</th>
                    <th className="py-3 px-5">Topic</th>
                    <th className="py-3 px-5">Your Ans</th>
                    <th className="py-3 px-5">Correct</th>
                    <th className="py-3 px-5">Time</th>
                    <th className="py-3 px-5">Status</th>
                    <th className="py-3 px-5 text-right">Editorial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {QUESTIONS_DATA.map((q, idx) => {
                    const ans = studentAnswers[idx];
                    const isCorrect = ans.selectedOption === q.correct;
                    const isSkipped = ans.selectedOption === null;
                    const isOpen = openEditorialIdx === idx;

                    return (
                      <React.Fragment key={idx}>
                        <tr className="hover:bg-slate-900/60">
                          <td className="py-3 px-5 font-mono font-bold text-white">Q{idx + 1}</td>
                          <td className="py-3 px-5">{q.topic}</td>
                          <td className={`py-3 px-5 font-mono font-bold ${isCorrect ? 'text-emerald-400' : isSkipped ? 'text-slate-500' : 'text-red-400'}`}>
                            {ans.selectedOption || 'None'}
                          </td>
                          <td className="py-3 px-5 font-mono font-bold text-emerald-400">{q.correct}</td>
                          <td className="py-3 px-5 font-mono text-slate-400">{ans.timeSpentSecs}s</td>
                          <td className="py-3 px-5">
                            {isCorrect ? (
                              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">CORRECT</span>
                            ) : isSkipped ? (
                              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400">SKIPPED</span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/10 text-red-400 border border-red-500/30">INCORRECT</span>
                            )}
                          </td>
                          <td className="py-3 px-5 text-right">
                            <button
                              onClick={() => setOpenEditorialIdx(isOpen ? null : idx)}
                              className="text-blue-400 hover:text-blue-300 font-semibold"
                            >
                              {isOpen ? 'Hide Editorial' : 'View Editorial'}
                            </button>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="bg-slate-950/80">
                            <td colSpan={7} className="p-4 border-t border-slate-800">
                              <p className="text-slate-300 leading-relaxed"><strong className="text-amber-400">Explanation:</strong> {q.editorial}</p>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" /> Submit Assessment?
            </h3>
            <p className="text-xs text-slate-400">
              You have answered <strong>{answeredCount}</strong> out of {totalQuestions} questions. Unanswered questions will receive 0 marks.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Resume
              </button>
              <button
                onClick={() => {
                  setIsSubmitModalOpen(false);
                  setTestSubmitted(true);
                }}
                className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold"
              >
                Confirm Submission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
