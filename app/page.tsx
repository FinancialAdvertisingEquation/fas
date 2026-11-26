'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Mail, Lock, ArrowRight, Users, AlertCircle } from 'lucide-react';
import { supabase } from './lib/supabase';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!isLogin && !refCode) {
      setError('El código de referido es obligatorio para registrarse.');
      setLoading(false);
      return;
    }

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else router.push('/dashboard');
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { referred_by: refCode } }
      });
      if (error) setError(error.message);
      else {
        alert('Registro exitoso. Revisa tu correo para confirmar o inicia sesión.');
        setIsLogin(true);
      }
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen px-6 pt-16 pb-10 flex flex-col relative">
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <div className="w-16 h-16 mb-4 relative">
          <div className="absolute inset-0 bg-gold/10 blur-xl rounded-full"></div>
          <div className="w-full h-full border border-gold/40 rounded-2xl flex items-center justify-center bg-black relative z-10">
            <Box size={32} className="text-gold" strokeWidth={1.5} />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">FAE Portal</h1>
        <p className="text-gray-400 text-xs">{isLogin ? 'Accede a tu cuenta' : 'Crea tu cuenta por invitación'}</p>
      </div>

      <div className="glass-card p-6 w-full relative z-10 border-gold/20">
        <form onSubmit={handleAuth} className="space-y-4">
          
          {!isLogin && (
            <div>
              <label className="text-[11px] text-gold font-bold ml-1 mb-1 block uppercase tracking-wider">Código de Referido (Obligatorio)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Users size={18} className="text-gold" />
                </div>
                <input 
                  type="text" 
                  placeholder="Ej. FAE-2024-XYZ" 
                  value={refCode}
                  onChange={(e) => setRefCode(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-gold text-white text-sm rounded-xl py-3.5 pl-11 pr-4 focus:outline-none placeholder:text-gray-600 font-mono"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-[11px] text-gray-500 font-medium ml-1 mb-1 block">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail size={18} className="text-gray-500" />
              </div>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com" 
                className="w-full bg-[#0a0a0a] border border-white/10 text-white text-sm rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-gray-500 placeholder:text-gray-600" 
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] text-gray-500 font-medium ml-1 mb-1 block">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock size={18} className="text-gray-500" />
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-[#0a0a0a] border border-white/10 text-white text-sm rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:border-gray-500 placeholder:text-gray-600" 
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs bg-red-500/10 p-2 rounded-lg">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full gradient-gold rounded-xl py-3.5 flex items-center justify-between px-5 mt-4 hover:opacity-90 transition shadow-[0_0_20px_rgba(229,193,88,0.3)] disabled:opacity-50"
          >
            <span className="flex-1 text-center font-bold">{loading ? 'Procesando...' : isLogin ? 'Ingresar' : 'Crear Cuenta'}</span>
            <div className="bg-black/10 p-1 rounded-full">
              <ArrowRight size={16} className="text-black" />
            </div>
          </button>
        </form>

        <div className="text-center mt-6 text-xs text-gray-400">
          {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <button onClick={() => setIsLogin(!isLogin)} className="text-gold font-bold hover:underline">
            {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
          </button>
        </div>
      </div>
    </main>
  );
}