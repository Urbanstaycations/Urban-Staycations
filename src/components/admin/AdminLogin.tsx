import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { dataService } from '../../lib/dataService';
import { Shield, Lock, Mail, ArrowLeft, KeyRound, AlertCircle, Sparkles } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: (userId: string, email: string) => void;
  onBackToPublic: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onBackToPublic }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // 1. If Supabase is configured, use Supabase Auth
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password.trim(),
        });

        if (error) {
          setErrorMsg(error.message);
          setLoading(false);
          return;
        }

        if (data?.user) {
          // Check if user.id exists in admin_users.user_id
          const isAdmin = await dataService.checkIsAdmin(data.user.id);
          if (isAdmin) {
            onSuccess(data.user.id, data.user.email || email);
          } else {
            setErrorMsg('You are signed in, but you are not authorized as an admin.');
          }
        }
      } catch (err: any) {
        setErrorMsg(err.message || 'Authentication error.');
      } finally {
        setLoading(false);
      }
    } else {
      // Offline / Demo mode simulation
      setTimeout(() => {
        if (email.toLowerCase().includes('admin') || password.length >= 4) {
          onSuccess('demo-admin-id', email || 'admin@aurelia-dining.com');
        } else {
          setErrorMsg('Invalid admin credentials. (Demo mode: Use any email containing "admin")');
        }
        setLoading(false);
      }, 500);
    }
  };

  const handleDemoAccess = () => {
    onSuccess('demo-admin-id', 'admin@aurelia-dining.com');
  };

  return (
    <div className="min-h-screen bg-[#120E0D] flex items-center justify-center p-4 relative overflow-hidden [color-scheme:dark]">
      
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        
        {/* Back Link */}
        <button
          onClick={onBackToPublic}
          className="inline-flex items-center gap-2 text-xs text-[#C5A059] hover:text-[#FDFBF7] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Public Website
        </button>

        {/* Login Card */}
        <div className="bg-[#1A1412] border border-[#3A2E2B] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#D4AF37] to-[#8B6508]" />

          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-3 text-[#D4AF37]">
              <Shield className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#FDFBF7]">Manager Portal</h2>
            <p className="text-xs text-[#E8DCC4]/70 mt-1 font-light">
              Sign in to manage reservations, tables, menus, and settings
            </p>
          </div>

          {!isSupabaseConfigured() && (
            <div className="mb-6 p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-200 text-xs flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#D4AF37] mb-0.5">Supabase Auth Standby</p>
                <p className="text-[11px] text-amber-200/80">
                  You can test the Manager Dashboard directly using Demo Access below or configure Supabase keys in environment settings.
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="admin@aurelia-dining.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl pl-10 pr-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl pl-10 pr-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#997528] text-[#120E0D] font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all"
            >
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>

          </form>

          {/* Quick Demo Access Button for preview testing */}
          <div className="mt-6 pt-6 border-t border-[#2A201C] text-center">
            <button
              onClick={handleDemoAccess}
              className="w-full py-2.5 px-4 rounded-xl bg-[#2A201C] hover:bg-[#3A2E2B] text-[#D4AF37] font-semibold text-xs border border-[#3A2E2B] transition-colors flex items-center justify-center gap-2"
            >
              <KeyRound className="w-4 h-4" /> Quick Manager Demo Entry
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
