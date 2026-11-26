'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Wallet, Calendar, AlertCircle, Crown, CheckCircle2 } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useUser, PLANES, formatMoney } from '../UserContext';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, planActual, saldoTotal, gananciaSemanal, metaSemanal, tareasCompletadasHoy, reclamarBonoTelegram } = useUser();
  
  const [showTelegram, setShowTelegram] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/');
    if (user) {
      const timer = setTimeout(() => setShowTelegram(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [user, loading, router]);

  if (loading || !user) return <div className="text-white text-center pt-20">Cargando...</div>;

  const progresoSemanal = Math.round((gananciaSemanal / metaSemanal) * 100);
  const tareasMetaHoy = PLANES[planActual].tareasDiarias;
  const beneficiosPlan = PLANES[planActual];

  return (
    <main className="min-h-screen pb-32">
      <div className="px-5 pt-12 pb-6 flex justify-between items-center border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
        <div>
          <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Panel de Control</p>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            FAE <span className="text-gold text-xs font-medium bg-gold/10 px-2 py-0.5 rounded-full border border-gold/20">Cercle {planActual}</span>
          </h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold to-yellow-200 flex items-center justify-center text-black font-bold shadow-lg shadow-gold/20">
          {user.email?.charAt(0).toUpperCase()}
        </div>
      </div>

      <div className="px-5 mt-6 space-y-6">
        <div className="glass-card p-6 relative overflow-hidden border-gold/30">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
            <Wallet size={16} className="text-gold" /> Balance Total
          </div>
          <h2 className="text-4xl font-serif font-bold text-white mb-1">
            {formatMoney(saldoTotal)}
          </h2>
          <div className="flex justify-between items-center mb-6">
            <p className="text-xs text-gray-500">Disponible para retiro cada domingo.</p>
            <Link href="/planes" className="text-xs text-gold font-bold bg-gold/10 px-2 py-1 rounded-md border border-gold/20 hover:bg-gold/20 transition">
              Subir de Plan ⚡
            </Link>
          </div>
          
          <Link href="/billetera" className={`w-full block text-center py-3.5 rounded-xl text-sm font-bold transition-all ${
            progresoSemanal >= 100 ? 'gradient-gold shadow-[0_0_15px_rgba(229,193,88,0.4)] hover:scale-[1.02]' : 'bg-white/5 text-gray-400 border border-white/10'
          }`}>
            {progresoSemanal >= 100 ? 'Retirar Ganancias' : `Faltan ${formatMoney(metaSemanal - gananciaSemanal)} para el 100%`}
          </Link>
        </div>

        <div className="glass-card p-5 border-white/5">
          <h3 className="text-white font-bold text-sm mb-3">Beneficios de tu Cercle {planActual}</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-300"><CheckCircle2 size={14} className="text-gold"/> Meta Semanal: {formatMoney(beneficiosPlan.metaSemanal)}</div>
            <div className="flex items-center gap-2 text-xs text-gray-300"><CheckCircle2 size={14} className="text-gold"/> Tareas diarias permitidas: {beneficiosPlan.tareasDiarias}</div>
            <div className="flex items-center gap-2 text-xs text-gray-300"><CheckCircle2 size={14} className="text-gold"/> Retorno de inversión: {beneficiosPlan.porcentajeRetorno}%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="glass-card p-5">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <Calendar size={16} className="text-gold" /> Meta Semanal
              </div>
              <span className="text-gold font-bold text-sm">{progresoSemanal}%</span>
            </div>
            <div className="w-full bg-[#111] rounded-full h-3 mb-3 border border-white/5">
              <div className="bg-gradient-to-r from-yellow-600 to-gold h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${Math.min(progresoSemanal, 100)}%` }}></div>
            </div>
            <p className="text-xs text-gray-400 flex items-center gap-1.5">
              <AlertCircle size={12} className="text-gold" /> Llevas {formatMoney(gananciaSemanal)} de {formatMoney(metaSemanal)}.
            </p>
          </div>

          <div className="glass-card p-5 flex items-center justify-between">
            <div>
              <div className="text-white font-semibold text-sm mb-1">Tareas de Hoy</div>
              <p className="text-xs text-gray-400">Completa {tareasMetaHoy} tareas para tu meta.</p>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(tareasMetaHoy)].map((_, i) => (
                <div key={i} className={`w-3 h-8 rounded-full ${i < tareasCompletadasHoy ? 'bg-gold' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-bold text-sm">Tareas VIP Desbloqueadas</h3>
            <Link href="/ganar" className="text-gold text-xs font-semibold cursor-pointer">Ver todas</Link>
          </div>
          <div className="glass p-4 rounded-2xl flex items-center justify-between border-gold/20 bg-gradient-to-r from-gold/5 to-transparent">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center border border-gold/30"><Crown size={18} className="text-gold" /></div>
              <div>
                <p className="text-sm font-bold text-white">Analizar Producto</p>
                <p className="text-xs text-gold font-semibold">+{formatMoney(3300)}</p>
              </div>
            </div>
            <Link href="/ganar" className="bg-white text-black text-xs font-bold px-4 py-2 rounded-lg hover:bg-gray-200 transition">Hacer</Link>
          </div>
        </div>
      </div>

      {showTelegram && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-card w-full max-w-sm p-6 text-center animate-in zoom-in-95">
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Bono de Telegram</h3>
            <p className="text-sm text-gray-400 mb-6">Únete a nuestro canal oficial y recibe <strong className="text-gold">{formatMoney(5000)}</strong> de regalo.</p>
            <a 
              href="https://t.me/TU_CANAL_AQUI" 
              target="_blank" 
              rel="noreferrer"
              onClick={() => { reclamarBonoTelegram(); setShowTelegram(false); }}
              className="w-full block gradient-gold py-3.5 rounded-xl font-bold text-sm mb-3"
            >
              Unirse y reclamar
            </a>
            <button onClick={() => setShowTelegram(false)} className="w-full glass py-3.5 rounded-xl font-bold text-sm text-gray-300">
              Después
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </main>
  );
}