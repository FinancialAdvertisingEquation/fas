'use client';
import { Copy } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useUser, PLANES } from '../UserContext';

export default function EquipoPage() {
  const { simularReferido } = useUser();
  const referralLink = "https://fae.app/register?ref=JD2024";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    alert("Enlace copiado");
  };

  return (
    <main className="min-h-screen pb-32">
      <div className="px-5 pt-12 pb-4 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
        <p className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Crecimiento</p>
        <h1 className="text-xl font-bold text-white">Mi Red FAE</h1>
      </div>

      <div className="px-5 mt-6 space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Invita y construye tu legado</h2>
          <p className="text-xs text-gray-400 px-4">Gana comisiones del <strong className="text-gold">40%</strong> cuando tus invitados adquieran un plan.</p>
        </div>

        <div className="glass-card p-2 flex items-center justify-between border-gold/30">
          <div className="pl-3 truncate text-xs text-gray-300 font-mono w-2/3">{referralLink}</div>
          <button onClick={copyToClipboard} className="gradient-gold px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2"><Copy size={14} /> Copiar</button>
        </div>

        <div className="glass-card p-5 border-dashed border-gold/40 bg-gold/5">
          <p className="text-xs text-white font-bold mb-2">🧪 Simulador de Ganancias (Prueba)</p>
          <p className="text-[10px] text-gray-400 mb-4">Haz clic para simular que un amigo compró un plan.</p>
          <div className="grid grid-cols-2 gap-2">
             <button onClick={() => simularReferido(10)} className="bg-white/10 text-white text-xs py-2 rounded-lg hover:bg-white/20">Amigo compra Ivory ($10)</button>
             <button onClick={() => simularReferido(100)} className="bg-white/10 text-white text-xs py-2 rounded-lg hover:bg-white/20">Amigo compra Noir ($100)</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-8">
          <div className="glass-card p-4 text-center border-white/5">
            <p className="text-xl font-serif font-bold text-white">12</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Directos</p>
          </div>
          <div className="glass-card p-4 text-center border-white/5">
            <p className="text-xl font-serif font-bold text-white">48</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Equipo Total</p>
          </div>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}