import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Music, AlertCircle } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { FloatingParticles } from './FloatingParticles';
import { useAuth } from '@/context/AuthContext';

export function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setError(null);
    setLoading(true);
    const result = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password, name || undefined);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{ background: [
          'radial-gradient(circle at 20% 30%, #7C3AED 0%, transparent 40%)',
          'radial-gradient(circle at 80% 70%, #22D3EE 0%, transparent 40%)',
          'radial-gradient(circle at 20% 30%, #7C3AED 0%, transparent 40%)',
        ]}}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <FloatingParticles count={14} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass-strong rounded-3xl p-8 shadow-card">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
              className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-glow"
            >
              <Music size={28} className="text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold">
              Echo<span className="text-gradient">Flow</span>
            </h1>
            <p className="mt-1 text-sm text-subtext">Feel Every Beat</p>
          </div>

          {/* Tabs */}
          <div className="mb-6 flex rounded-full bg-white/5 p-1">
            {(['login', 'signup'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null); }}
                className="relative flex-1 rounded-full py-2 text-sm font-medium capitalize transition-colors"
              >
                {mode === m && (
                  <motion.div
                    layoutId="authTab"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
                <span className={`relative z-10 ${mode === m ? 'text-white' : 'text-subtext'}`}>
                  {m === 'login' ? 'Sign In' : 'Sign Up'}
                </span>
              </button>
            ))}
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 flex items-center gap-2 overflow-hidden rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="popLayout">
              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <InputField icon={<User size={18} />} placeholder="Your name" value={name} onChange={setName} />
                </motion.div>
              )}
            </AnimatePresence>

            <InputField icon={<Mail size={18} />} placeholder="Email address" value={email} onChange={setEmail} type="email" />
            <InputField
              icon={<Lock size={18} />}
              placeholder="Password"
              value={password}
              onChange={setPassword}
              type={showPassword ? 'text' : 'password'}
              trailing={
                <button type="button" onClick={() => setShowPassword((s) => !s)} className="text-subtext hover:text-white">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            <MagneticButton
              type="submit"
              disabled={loading || !email || !password}
              className="w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 font-semibold text-white shadow-glow disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white" animate={{ rotate: 360 }} transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }} />
                  Loading...
                </span>
              ) : mode === 'login' ? 'Sign In' : 'Create Account'}
            </MagneticButton>
          </form>

          <p className="mt-6 text-center text-xs text-subtext">
            By continuing you agree to EchoFlow's Terms & Privacy Policy
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function InputField({
  icon,
  placeholder,
  value,
  onChange,
  type = 'text',
  trailing,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-colors focus-within:border-primary/50">
      <span className="text-subtext">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent text-sm text-white placeholder:text-subtext focus:outline-none"
      />
      {trailing}
    </div>
  );
}
