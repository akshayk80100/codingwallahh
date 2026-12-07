import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, X, Terminal, RotateCcw } from 'lucide-react';

export default function AiDoubtSolver() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Namaste! 👋 I am your Coding Wallah AI Doubt Assistant. Paste your code snippet, error trace, or question to get line-by-line debugging and complexity analysis!'
    }
  ]);
  const [prompt, setPrompt] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSend = () => {
    if (!prompt.trim()) return;

    const userText = prompt;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setPrompt('');
    setIsThinking(true);

    // Simulated LLM Call (Connects to OpenAI / Gemini API in production)
    setTimeout(() => {
      let aiResponse = "";
      const lower = userText.toLowerCase();

      if (lower.includes("segfault") || lower.includes("pointer")) {
        aiResponse = "💡 **Bug Diagnosis: Segmentation Fault**\n\nYou are dereferencing a dangling pointer or accessing memory beyond allocated boundaries.\n\n```cpp\n// Fix: Verify boundary and null condition\nif (ptr != nullptr && index < size) {\n    return ptr[index];\n}\n```\n**Complexity:** Time: O(1) | Space: O(1)";
      } else if (lower.includes("tle") || lower.includes("time limit")) {
        aiResponse = "⚡ **TLE Optimization:**\nYour current solution runs in O(N²) quadratic time. Consider utilizing a **Monotonic Stack** or **Sliding Window** with a Frequency Map to reduce time complexity to **O(N)**.";
      } else {
        aiResponse = `✅ **Analysis & Recommendation:**\nI analyzed your logic. Here is the optimized pattern:\n\n\`\`\`javascript\n// Optimized Map lookup pattern\nconst map = new Map();\nfor (const item of list) {\n  if (map.has(item)) return map.get(item);\n  map.set(item, true);\n}\n\`\`\`\nLet me know if you would like me to dry-run this on a custom test case!`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsThinking(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-full shadow-2xl border border-white/20 transition-all hover:scale-105"
        >
          <Bot className="w-4 h-4 text-amber-300" />
          <span>AI Doubt Solver</span>
          <span className="px-1.5 py-0.5 bg-emerald-500 text-[10px] rounded-full uppercase">Instant</span>
        </button>
      )}

      {isOpen && (
        <div className="w-[360px] sm:w-[440px] h-[560px] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  Coding Wallah AI Tutor
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </h4>
                <p className="text-[10px] text-slate-400">DSA & Syntax Assistance</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMessages([{ sender: 'ai', text: 'Chat cleared. Ask away!' }])}
                className="p-1 text-slate-400 hover:text-white"
                title="Clear Chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto text-[11px] whitespace-nowrap">
            <button
              onClick={() => setPrompt("Why am I getting Segmentation Fault in C++ pointers?")}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full border border-slate-700"
            >
              ⚡ Segfault
            </button>
            <button
              onClick={() => setPrompt("Explain Time & Space Complexity of QuickSort")}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full border border-slate-700"
            >
              ⏱️ QuickSort
            </button>
            <button
              onClick={() => setPrompt("How to resolve TLE in Dynamic Programming?")}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full border border-slate-700"
            >
              🐛 DP TLE
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`rounded-xl p-3 max-w-[85%] whitespace-pre-wrap ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white font-mono rounded-tr-none'
                      : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none font-sans'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-slate-800 p-2.5 rounded-xl text-slate-300 animate-pulse">
                  Analyzing code AST & detecting bugs...
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              rows={2}
              placeholder="Paste code or type error (Enter to send)..."
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono resize-none"
            />
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                <Terminal className="w-3 h-3" /> Shift + Enter for newline
              </span>
              <button
                onClick={handleSend}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <span>Solve</span>
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
