import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, KeyRound, Check, AlertCircle, LogOut } from 'lucide-react';

export const AdminProfileView: React.FC = () => {
  const { adminUser, changeAdminPassword, logoutAdmin } = useApp();

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [msg, setMsg] = useState<{ success: boolean; text: string } | null>(null);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    if (newPass !== confirmPass) {
      setMsg({ success: false, text: 'New passwords do not match.' });
      return;
    }

    if (newPass.length < 6) {
      setMsg({ success: false, text: 'Password must be at least 6 characters long.' });
      return;
    }

    const res = changeAdminPassword(currentPass, newPass);
    setMsg({ success: res.success, text: res.message });

    if (res.success) {
      setCurrentPass('');
      setNewPass('');
      setConfirmPass('');
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="border-b border-[#1e2d52] pb-4">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37]">
          Administrator Credentials
        </span>
        <h1 className="text-2xl font-serif font-bold text-slate-100 flex items-center space-x-2">
          <User className="w-6 h-6 text-[#d4af37]" />
          <span>Security & Profile Settings</span>
        </h1>
      </div>

      {/* Profile Overview */}
      <div className="p-6 bg-[#0b1328] border border-[#1e2d52] rounded-2xl flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#d4af37] to-[#806110] p-0.5">
            <div className="w-full h-full bg-[#070c1a] rounded-full flex items-center justify-center font-serif text-[#d4af37] font-bold text-xl">
              S
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-slate-100 text-lg">{adminUser?.name || 'Sky View Administrator'}</h2>
            <p className="text-xs font-mono text-slate-400">{adminUser?.email}</p>
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-950 text-amber-300 border border-amber-500/30">
              Role: {adminUser?.role}
            </span>
          </div>
        </div>

        <button
          onClick={logoutAdmin}
          className="px-4 py-2 bg-rose-950 text-rose-300 border border-rose-500/40 hover:bg-rose-900 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>End Session</span>
        </button>
      </div>

      {/* Change Password Form */}
      <form onSubmit={handleChangePassword} className="bg-[#0b1328] border border-[#1e2d52] rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-200">
        <div className="border-b border-[#17223b] pb-2 flex items-center space-x-2">
          <KeyRound className="w-4 h-4 text-[#d4af37]" />
          <h3 className="font-serif font-bold text-slate-100 text-sm uppercase">
            Change Administrator Password
          </h3>
        </div>

        {msg && (
          <div
            className={`p-3 rounded text-xs flex items-center space-x-2 border ${
              msg.success
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-950/80 border-rose-500/40 text-rose-300'
            }`}
          >
            {msg.success ? <Check className="w-4 h-4 shrink-0 text-emerald-400" /> : <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />}
            <span>{msg.text}</span>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Current Password</label>
            <input
              type="password"
              required
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">New Password</label>
            <input
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block uppercase tracking-wider text-slate-400 mb-1">Confirm New Password</label>
            <input
              type="password"
              required
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="Confirm new password"
              className="w-full bg-[#050814] border border-[#223563] rounded-lg p-2.5 text-slate-100 focus:border-[#d4af37] focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold uppercase tracking-wider hover:brightness-110 flex items-center space-x-1.5 shadow-lg"
          >
            <KeyRound className="w-4 h-4" />
            <span>Update Password</span>
          </button>
        </div>
      </form>
    </div>
  );
};
