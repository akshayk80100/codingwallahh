import React, { useState } from 'react';
import { Lock, UserCheck, ShieldAlert, X } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [role, setRole] = useState('student'); // 'student' | 'instructor'
  const [email, setEmail] = useState('aman.gupta@codingwallah.in');
  const [password, setPassword] = useState('••••••••••••');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLoginSuccess({ role, email, name: role === 'student' ? 'Aman Gupta' : 'Prof. H. C. Verma' });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white">Coding Wallah Single Sign-On</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1.5">Select Role Portal</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { setRole('student'); setEmail('aman.gupta@codingwallah.in'); }}
                className={`py-2 rounded-lg font-semibold flex items-center justify-center gap-2 border ${
                  role === 'student'
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" /> Student
              </button>
              <button
                type="button"
                onClick={() => { setRole('instructor'); setEmail('instructor.verma@codingwallah.in'); }}
                className={`py-2 rounded-lg font-semibold flex items-center justify-center gap-2 border ${
                  role === 'instructor'
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" /> Instructor / Admin
              </button>
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Email / Student ID</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition"
          >
            Access {role === 'student' ? 'Student Workspace' : 'Instructor Admin Panel'}
          </button>
        </form>
      </div>
    </div>
  );
}
