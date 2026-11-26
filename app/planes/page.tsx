'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, X, ShieldAlert, CheckCircle2, Wallet, AlertTriangle } from 'lucide-react';
import QRCode from 'react-qr-code';
import { ethers } from 'ethers';
import BottomNav from '../components/BottomNav';
import { useUser, PLANES, formatMoney } from '../UserContext';

export default function PlanesPage() {
  const router = useRouter();
  const { user, loading, planActual, solicitarPlan, activeWallet, isAdmin } = useUser();
  const [planSeleccionado, setPlanSeleccionado] = useState<keyof typeof PLANES | null>(null);
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/');
  }, [user, loading, router]);

  if (loading || !user) return <div className="text-white text-center pt-20">Cargando...</div>;

  const copiarDireccion = () => {
    if (activeWallet) {
      navigator.clipboard.writeText(activeWallet);
      alert("Dirección copiada al portapapeles");
    }
  };

  const handlePagarConMetaMask = async () => {
    if (!planSeleccionado || !activeWallet) return;
    
    if (typeof window.ethereum === 'undefined') {
      alert("MetaMask no está instalado. Por favor instálalo o usa el QR para pagar desde tu móvil.");
      return;
    }

    try {
      setIsPaying(true);
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      
      // Simulación de transacción
      const tx = await signer.sendTransaction({
        to: activeWallet,
        value: ethers.parseEther((PLANES[planSeleccionado].costo / 2000).toString()) 
      });

      alert("Transacción enviada. Esperando confirmación de la red...");
      await tx.wait();
      
      solicitarPlan(planSeleccionado);
      setPlanSeleccionado(null);
      alert("¡Pago verificado con éxito en la Blockchain!");

    } catch (error) {
      console.error(error);
      alert("Pago cancelado o fallido. Revisa tu billetera de MetaMask.");
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <main className="min-h-screen pb-32">
      <div className="px-5 pt-12 pb-4 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
        <h1 className="text-xl font-bold text-white">Cercle Privado FAE</h1>
      </div>

      <div className="px-5 mt-6 space-y-4">
        {(Object.keys(PLANES) as Array<keyof typeof PLANES>).map((planKey) => {
          const plan = PLANES[planKey];
          const isActive = planActual === planKey;

          return (
            <div key={planKey} className={`glass-card p-5 relative ${isActive ? 'border-gold shadow-[0_0_15px_rgba(229,193,88,0.2)]' : 'border-white/5'}`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-serif font-bold text-white">Cercle {planKey}</h3>
                <p className="text-lg font-bold text-gold">{formatMoney(plan.costo)}</p>
              </div>
              
              {/* BENEFICIOS */}
              <div className="space-y-1.5 mb-4">
                {plan.beneficios.map((beneficio, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                    <CheckCircle2 size={12} className="text-gold" /> {beneficio}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => plan.costo > 0 ? setPlanSeleccionado(planKey) : null}
                disabled={isActive || plan.costo === 0}
                className={`w-full py-3 rounded-xl font-bold text-sm ${
                  isActive ? 'bg-white/10 text-white' : 'gradient-gold text-black hover:opacity-90'
                }`}
              >
                {isActive ? 'Plan Actual' : plan.costo === 0 ? 'Plan Base' : 'Comprar Plan'}
              </button>
            </div>
          );
        })}
      </div>

      {/* MODAL DE PAGO */}
      {planSeleccionado && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="glass-card w-full max-w-md p-6 animate-in zoom-in-95 mb-10 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">Pagar Plan {planSeleccionado}</h3>
              <button onClick={() => setPlanSeleccionado(null)} className="p-2 bg-white/5 rounded-full hover:bg-white/10">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            
            <p className="text-xs text-gray-400 mb-4">
              Monto a enviar: <strong className="text-gold">{formatMoney(PLANES[planSeleccionado].costo)}</strong> en USDT.
            </p>

            {/* QR CODE */}
            <div className="bg-white p-3 rounded-xl w-48 h-48 mx-auto mb-4 flex items-center justify-center">
              {activeWallet ? <QRCode value={activeWallet} size={160} /> : <p className="text-black text-xs text-center">Cargando QR...</p>}
            </div>

            {/* DIRECCIÓN */}
            <div className="bg-[#0a0a0a] border border-gold/30 p-3 rounded-xl flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-gray-300 truncate w-3/4">{activeWallet || 'Cargando...'}</span>
              <button onClick={copiarDireccion} className="text-gold hover:text-white p-1"><Copy size={16} /></button>
            </div>

            {/* ADVERTENCIAS */}
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl mb-4">
              <div className="flex items-start gap-2">
                <AlertTriangle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-red-200 font-bold mb-1">Advertencia Importante</p>
                  <ul className="text-[10px] text-red-300/80 space-y-1 list-disc pl-3">
                    <li>Asegúrate de enviar por la red <strong>BEP20 (BSC)</strong> o <strong>ERC20 (Ethereum)</strong>.</li>
                    <li>Envía el monto <strong>exacto</strong>.</li>
                    <li>Deberás cubrir la comisión de red (Gas Fee).</li>
                  </ul>
                </div>
              </div>
            </div>

            {isAdmin && (
              <div className="flex items-start gap-2 mb-4 bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20">
                <ShieldAlert size={14} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                <p className="text-[10px] text-yellow-200/70">[ADMIN] Billetera rotativa. Límite: $1.000,00.</p>
              </div>
            )}

            {/* BOTONES */}
            <div className="space-y-3">
              <button onClick={handlePagarConMetaMask} disabled={isPaying} className="w-full bg-[#F6851B] hover:bg-[#E2761B] text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition">
                <Wallet size={18} /> {isPaying ? 'Procesando...' : 'Pagar con MetaMask'}
              </button>
              <button onClick={() => { solicitarPlan(planSeleccionado); setPlanSeleccionado(null); }} className="w-full glass py-3.5 rounded-xl font-bold text-sm text-gray-300">
                Ya realicé la transferencia manual
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </main>
  );
}