'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Wallet, Trophy, Clock, HelpCircle, Image as ImageIcon, Globe, LogOut, ChevronRight } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useUser } from '../UserContext';

export default function PerfilPage() {
  const router = useRouter();
  const { user, loading, logout } = useUser();

  useEffect(() => {
    if (!loading && !user) router.push('/');
  }, [user, loading, router]);

  if (loading || !user) return <div className="text-white text-center pt-20">Cargando...</div>;

  const menuItems = [
    { icon: User, label: "Cuenta" },
    { icon: Wallet, label: "Dirección de pago" },
    { icon: Trophy, label: "Recompensas" },
    { icon: Clock, label: "Historial" },
    { icon: HelpCircle, label: "Ayuda" },
    { icon: ImageIcon, label: "Ingresos por historias" },
  ];

  return (
    <main className="min-h-screen pb-32 pt-12 px-5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-gold to-yellow-200 flex items-center justify-center text-black text-2xl font-bold shadow-lg shadow-gold/20">
          {user.email?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">{user.email?.split('@')[0]}</h1>
          <span className="text-[10px] font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-md mt-1 inline-block uppercase">
            Activo
          </span>
        </div>
      </div>

      <div className="glass-card flex flex-col rounded-3xl overflow-hidden border-white/5">
        {menuItems.map((item, index) => (
          <button key={index} className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                <item.icon size={18} className="text-gray-300" />
              </div>
              <span className="font-semibold text-sm text-gray-200">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-600" />
          </button>
        ))}
        
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
              <Globe size={18} className="text-gray-300" />
            </div>
            <span className="font-semibold text-sm text-gray-200">Idioma</span>
          </div>
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-bold">
            <Globe size={14} className="text-gold" /> ES
          </div>
        </div>

        <button onClick={logout} className="flex items-center justify-between p-5 hover:bg-red-500/10 transition-colors text-red-400">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center">
              <LogOut size={18} />
            </div>
            <span className="font-semibold text-sm">Salir</span>
          </div>
        </button>
      </div>

      <BottomNav />
    </main>
  );
}