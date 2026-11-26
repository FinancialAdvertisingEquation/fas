'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Play, Lock, Crown } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useUser, PLANES, formatMoney } from '../UserContext';

export default function GanarPage() {
  const router = useRouter();
  const { user, loading, planActual, tareasCompletadasHoy, completarTarea } = useUser();
  const limiteTareas = PLANES[planActual].tareasDiarias;

  useEffect(() => {
    if (!loading && !user) router.push('/');
  }, [user, loading, router]);

  if (loading || !user) return <div className="text-white text-center pt-20">Cargando...</div>;

  const handleTareaCompletada = (recompensa: number) => {
    if (tareasCompletadasHoy >= limiteTareas) {
      alert("Has alcanzado el límite de tareas diarias para tu plan.");
      return;
    }
    completarTarea(recompensa);
    alert(`¡Tarea completada! Has ganado ${formatMoney(recompensa)}`);
  };

  return (
    <main className="min-h-screen pb-32">
      <div className="px-5 pt-12 pb-4 flex justify-between items-center border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
        <div>
          <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Centro de Tareas</p>
          <h1 className="text-xl font-bold text-white">Mirar y Ganar</h1>
        </div>
        <div className="glass px-3 py-1 rounded-full text-xs font-bold text-gold border-gold/30">
          {tareasCompletadasHoy}/{limiteTareas} HOY
        </div>
      </div>

      <div className="px-5 mt-6 space-y-4">
        <div className="glass-card p-5 relative overflow-hidden border-gold/40 shadow-[0_0_20px_rgba(229,193,88,0.1)]">
          <div className="absolute top-0 right-0 bg-gold text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1"><Crown size={12} /> VIP</div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30"><Play size={20} className="text-gold" /></div>
              <div>
                <p className="font-bold text-sm text-white">Analizar Producto FAE</p>
                <p className="text-gold font-bold text-sm">+{formatMoney(3300)}</p>
              </div>
            </div>
            <button onClick={() => handleTareaCompletada(3300)} className="gradient-gold px-4 py-2 rounded-lg text-xs font-bold shadow-lg shadow-gold/20">Ver</button>
          </div>
        </div>

        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20"><Play size={18} className="text-emerald-400" /></div>
            <div>
              <p className="font-bold text-sm text-white">Adselect Partner</p>
              <p className="text-gray-400 font-bold text-xs">+{formatMoney(300)}</p>
            </div>
          </div>
          <button onClick={() => handleTareaCompletada(300)} className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition">Ver</button>
        </div>

        <div className="glass-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20"><Play size={18} className="text-purple-400" /></div>
            <div>
              <p className="font-bold text-sm text-white">Trading P2P Guide</p>
              <p className="text-gray-400 font-bold text-xs">+{formatMoney(500)}</p>
            </div>
          </div>
          <button onClick={() => handleTareaCompletada(500)} className="bg-white text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition">Ver</button>
        </div>

        <div className="glass-card p-4 flex items-center justify-between opacity-50 grayscale">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700"><Lock size={18} className="text-gray-500" /></div>
            <div>
              <p className="font-bold text-sm text-white">Encuesta Premium</p>
              <p className="text-gray-400 font-bold text-xs">+{formatMoney(1500)}</p>
              <p className="text-[10px] text-gray-500">Requiere Plan Noir</p>
            </div>
          </div>
          <button className="bg-gray-800 text-gray-500 px-4 py-2 rounded-lg text-xs font-bold cursor-not-allowed">Bloqueado</button>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}