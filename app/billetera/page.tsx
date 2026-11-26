'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDownLeft, Wallet, CalendarX } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useUser, formatMoney, getDiasParaPago } from '../UserContext';

export default function BilleteraPage() {
  const router = useRouter();
  const { user, loading, saldoTotal, gananciaSemanal, metaSemanal } = useUser();
  
  useEffect(() => {
    if (!loading && !user) router.push('/');
  }, [user, loading, router]);

  if (loading || !user) return <div className="text-white text-center pt-20">Cargando...</div>;

  const porcentaje = Math.min((gananciaSemanal / metaSemanal) * 100, 100);
  const pagoProporcional = (metaSemanal * (porcentaje / 100));
  const diasParaPago = getDiasParaPago();

  return (
    <main className="min-h-screen pb-32">
      <div className="px-5 pt-12 pb-4 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
        <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Finanzas</p>
        <h1 className="text-xl font-bold text-white">Mi Billetera</h1>
      </div>

      <div className="px-5 mt-6 space-y-6">
        <div className="glass-card p-6 text-center border-gold/20">
          <div className="flex justify-center mb-2"><Wallet size={24} className="text-gold" /></div>
          <p className="text-gray-400 text-xs font-semibold mb-1">Saldo Total Histórico</p>
          <h2 className="text-4xl font-serif font-bold text-white mb-2">{formatMoney(saldoTotal)}</h2>
          
          <div className="bg-black/40 rounded-xl p-4 mb-4 mt-6 border border-white/5">
            <p className="text-xs text-gray-400 mb-1">Pago proporcional de esta semana:</p>
            <p className="text-xl font-bold text-gold mb-2">{formatMoney(pagoProporcional)}</p>
            <p className="text-[10px] text-gray-500">Basado en el {porcentaje.toFixed(1)}% de tus tareas completadas.</p>
          </div>
          
          {/* LÓGICA DE DÍA DE PAGO */}
          {diasParaPago > 0 ? (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center justify-center gap-2 mb-2">
              <CalendarX size={18} className="text-red-400" />
              <p className="text-xs text-red-300 font-bold">
                Retiros habilitados en {diasParaPago} {diasParaPago === 1 ? 'día' : 'días'} (Domingo)
              </p>
            </div>
          ) : (
            <button 
              className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
                gananciaSemanal > 0 ? 'gradient-gold shadow-[0_0_15px_rgba(229,193,88,0.3)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              {gananciaSemanal > 0 ? `Retirar ${formatMoney(pagoProporcional)}` : 'Sin fondos esta semana'}
            </button>
          )}
        </div>

        <div>
          <h3 className="text-white font-bold text-sm mb-4">Historial Reciente</h3>
          <div className="space-y-3">
            <div className="glass p-4 rounded-xl flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center"><ArrowDownLeft size={16} className="text-green-400" /></div>
                <div>
                  <p className="text-sm font-semibold text-white">Tareas completadas</p>
                  <p className="text-[10px] text-gray-400">Esta semana</p>
                </div>
              </div>
              <span className="text-green-400 font-bold text-sm">+{formatMoney(gananciaSemanal)}</span>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}