import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, Lock, ArrowLeft, KeyRound, Check, AlertCircle } from 'lucide-react';

export const AdminForbidden: React.FC = () => {
  const { loginAdmin, forgotPasswordRequest, navigateToPath } = useApp();

  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState<{ success: boolean; text: string } | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const success = loginAdmin(email, password);
    if (!success) {
      setErrorMsg('Invalid admin credentials. Please check your email or password.');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = forgotPasswordRequest(forgotEmail);
    setForgotMsg({ success: res.success, text: res.message });
  };

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Background Ambient Red/Gold Lock Shield */}
      <div className="absolute w-96 h-96 bg-rose-950/20 rounded-full blur-3xl -top-20 -left-20 pointer-events-none"></div>
      <div className="absolute w-96 h-96 bg-amber-950/20 rounded-full blur-3xl -bottom-20 -right-20 pointer-events-none"></div>

      <div className="max-w-md w-full bg-[#0a1024] border border-[#1e2d52] rounded-2xl p-8 shadow-2xl space-y-6 relative z-10 text-center">
        {/* Badge */}
        <div className="w-16 h-16 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-400 mx-auto flex items-center justify-center shadow-lg">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-rose-400 font-bold">
            HTTP 403 Forbidden
          </span>
          <h1 className="text-2xl font-serif font-bold text-slate-100">
            Access Denied
          </h1>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            The requested route <code className="text-[#d4af37] font-mono font-bold">/admin</code> is restricted to authorized Sky View Apartment staff and management personnel only.
          </p>
        </div>

        {!showLogin ? (
          /* Initial 403 Screen Options */
          <div className="pt-2 space-y-3">
            <button
              onClick={() => setShowLogin(true)}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center space-x-2 shadow-lg"
            >
              <Lock className="w-4 h-4" />
              <span>Authenticate as Administrator</span>
            </button>

            <button
              onClick={() => navigateToPath('/')}
              className="w-full py-2.5 px-4 rounded-lg bg-[#111c38] text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 border border-[#1e2d52] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Public Website</span>
            </button>
          </div>
        ) : !showForgot ? (
          /* Login Form */
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left pt-2">
            <div className="border-b border-[#1e2d52] pb-2 flex items-center justify-between">
              <span className="text-xs font-serif font-bold text-[#d4af37] uppercase tracking-wider">
                Staff Authentication
              </span>
              <button
                type="button"
                onClick={() => setShowLogin(false)}
                className="text-[11px] text-slate-400 hover:text-slate-200"
              >
                Back
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-950/80 border border-rose-500/40 text-rose-300 rounded text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@skyviewapartment.com"
                className="w-full bg-[#050814] border border-[#223563] text-slate-200 text-xs rounded-lg p-2.5 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[11px] uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className="text-[10px] text-[#d4af37] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#050814] border border-[#223563] text-slate-200 text-xs rounded-lg p-2.5 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <div className="p-2.5 bg-[#0d172e] border border-amber-500/20 rounded text-[11px] text-amber-200/80">
              💡 <span className="font-semibold text-[#d4af37]">Demo Credentials:</span> <br />
              Email: <code className="font-bold text-white">admin@skyviewapartment.com</code><br />
              Password: <code className="font-bold text-white">admin123</code>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c86b] text-[#070c1a] font-serif font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg"
            >
              Log In to Admin Dashboard
            </button>
          </form>
        ) : (
          /* Forgot Password Form */
          <form onSubmit={handleForgotSubmit} className="space-y-4 text-left pt-2">
            <div className="border-b border-[#1e2d52] pb-2 flex items-center justify-between">
              <span className="text-xs font-serif font-bold text-[#d4af37] uppercase tracking-wider">
                Reset Password
              </span>
              <button
                type="button"
                onClick={() => setShowForgot(false)}
                className="text-[11px] text-slate-400 hover:text-slate-200"
              >
                Back to Login
              </button>
            </div>

            {forgotMsg && (
              <div
                className={`p-3 rounded text-xs flex items-start space-x-2 border ${
                  forgotMsg.success
                    ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/80 border-rose-500/40 text-rose-300'
                }`}
              >
                {forgotMsg.success ? (
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                )}
                <span>{forgotMsg.text}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                Enter Admin Email
              </label>
              <input
                type="email"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="admin@skyviewapartment.com"
                className="w-full bg-[#050814] border border-[#223563] text-slate-200 text-xs rounded-lg p-2.5 focus:border-[#d4af37] focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#d4af37] text-black font-serif font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-all flex items-center justify-center space-x-2"
            >
              <KeyRound className="w-4 h-4" />
              <span>Send Reset Instructions</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
