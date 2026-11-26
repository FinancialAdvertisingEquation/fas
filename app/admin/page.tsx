'use client';
import { useState, useEffect } from 'react';
import { Shield, Activity, Users, ArrowDownLeft, RefreshCw, MessageSquare } from 'lucide-react';
import { useUser, formatMoney, PLANES } from '../UserContext';
import Link from 'next/link';

export default function AdminPage() {
  const { 
    isAdmin, setIsAdmin, activeWallet, 
    usuariosDB, fetchUsuariosDB, actualizarPlanUsuario,
    retiros, aprobarRetiro,
    asesorias, resolverAsesoria,
    forzarRotacionBilletera
  } = useUser();
  
  const [tab, setTab] = useState<'usuarios' | 'retiros' | 'billetera' | 'asesorias'>('usuarios');

  // Cargar usuarios en tiempo real al entrar a la pestaña
  useEffect(() => {
    if (isAdmin) {
      fetchUsuariosDB();
    }
  }, [isAdmin, tab]); // Se ejecuta al cambiar de pestaña o entrar

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <Shield size={48} className="text-gray-600 mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">Área Restringida</h1>
        <p className="text-gray-400 text-xs mb-6">Solo administradores pueden ver esto.</p>
        <button onClick={() => setIsAdmin(true)} className="gradient-gold px-8 py-3.5 rounded-xl font-bold shadow-[0_0_15px_rgba(229,193,88,0.3)] hover:scale-105 transition-transform">
          Simular Login Admin
        </button>
        <Link href="/dashboard" className="text-gray-500 text-xs mt-8 hover:text-white transition">← Volver al inicio</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen pb-10 bg-[#080808]">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 border-b border-gold/20 bg-[#050505] sticky top-0 z-40 flex justify-between items-center">
        <div>
          <p className="text-gold text-[10px] font-bold tracking-widest uppercase mb-1">Panel de Control</p>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">Admin FAE <Shield size={16} className="text-gold" /></h1>
        </div>
        <button onClick={() => setIsAdmin(false)} className="text-xs text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition">
          Salir
        </button>
      </div>

      {/* Tabs / Menú Superior */}
      <div className="flex px-3 mt-4 gap-1 overflow-x-auto pb-2 scrollbar-hide">
        <button onClick={() => setTab('usuarios')} className={`flex-1 min-w-[80px] py-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors ${tab === 'usuarios' ? 'bg-gold text-black' : 'bg-white/5 text-gray-400'}`}>
          <Users size={12} /> Usuarios
        </button>
        <button onClick={() => setTab('retiros')} className={`flex-1 min-w-[80px] py-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors ${tab === 'retiros' ? 'bg-gold text-black' : 'bg-white/5 text-gray-400'}`}>
          <ArrowDownLeft size={12} /> Retiros
        </button>
        <button onClick={() => setTab('billetera')} className={`flex-1 min-w-[80px] py-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors ${tab === 'billetera' ? 'bg-gold text-black' : 'bg-white/5 text-gray-400'}`}>
          <Activity size={12} /> Billetera
        </button>
        <button onClick={() => setTab('asesorias')} className={`flex-1 min-w-[80px] py-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors ${tab === 'asesorias' ? 'bg-gold text-black' : 'bg-white/5 text-gray-400'}`}>
          <MessageSquare size={12} /> Soporte
        </button>
      </div>

      <div className="px-5 mt-4">
        
        {/* TAB: USUARIOS */}
        {tab === 'usuarios' && (
          <div className="space-y-3">
            <h2 className="text-white font-bold text-sm mb-2">Base de Datos de Usuarios</h2>
            
            {usuariosDB.length === 0 ? (
              <div className="glass-card p-6 text-center border-white/5">
                <Users size={32} className="text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-400">No hay usuarios registrados aún.</p>
                <p className="text-xs text-gray-500 mt-1">Los usuarios aparecerán aquí en tiempo real cuando se registren.</p>
              </div>
            ) : (
              usuariosDB.map((u) => (
                <div key={u.id} className="glass-card p-4 border-white/5 flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-bold text-white">{u.email}</p>
                      <p className="text-[10px] text-gray-400">ID: {u.id.slice(0, 8)}...</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-bold text-sm">{formatMoney(u.balance_ecus || 0)}</p>
                      <p className="text-[9px] text-gray-500">Saldo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <select 
                      value={u.plan}
                      onChange={(e) => actualizarPlanUsuario(u.id, e.target.value as keyof typeof PLANES)}
                      className="flex-1 bg-[#111] border border-white/10 text-xs text-white rounded-lg py-1.5 px-2 focus:outline-none focus:border-gold"
                    >
                      {(Object.keys(PLANES) as Array<keyof typeof PLANES>).map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    <span className="text-[10px] bg-green-500/10 text-green-400 px-2 py-1 rounded-md border border-green-500/20">Activo</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB: RETIROS */}
        {tab === 'retiros' && (
          <div className="space-y-3">
            <h2 className="text-white font-bold text-sm mb-2">Solicitudes de Retiro (Domingos)</h2>
            {retiros.map(r => (
              <div key={r.id} className="glass-card p-4 border-white/5 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-white">{r.userEmail}</p>
                  <p className="text-gold font-bold text-sm mt-1">{formatMoney(r.monto)}</p>
                </div>
                {r.estado === 'Pendiente' ? (
                  <button onClick={() => aprobarRetiro(r.id)} className="bg-green-500 text-black text-xs font-bold px-3 py-2 rounded-lg hover:bg-green-400">
                    Aprobar Pago
                  </button>
                ) : (
                  <span className="text-[10px] bg-white/10 text-gray-400 px-2 py-1 rounded-md">Pagado</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB: BILLETERA */}
        {tab === 'billetera' && (
          <div className="glass-card p-6 border-gold/30">
            <div className="flex items-center gap-2 text-gold font-bold mb-4">
              <Activity size={18} /> Monitoreo de Billetera
            </div>
            <p className="text-xs text-gray-400 mb-1">Dirección actual de recepción:</p>
            <p className="text-[10px] font-mono text-white bg-black/50 p-3 rounded mb-4 break-all border border-white/5">{activeWallet}</p>
            
            <div className="w-full bg-[#111] rounded-full h-2 mb-2">
              <div className="bg-gold h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
            <p className="text-[10px] text-gray-500 text-right mb-6">$450.00 / $1,000.00</p>

            <button onClick={forzarRotacionBilletera} className="w-full bg-white/10 text-white text-xs font-bold py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 hover:bg-white/20 transition">
              <RefreshCw size={14} /> Forzar Rotación Manual
            </button>
          </div>
        )}

        {/* TAB: ASESORIAS */}
        {tab === 'asesorias' && (
          <div className="space-y-3">
            <h2 className="text-white font-bold text-sm mb-2">Tickets de Soporte</h2>
            {asesorias.map(a => (
              <div key={a.id} className="glass-card p-4 border-white/5 flex flex-col gap-3">
                <div>
                  <p className="text-xs text-gold font-bold">{a.userEmail}</p>
                  <p className="text-sm text-white mt-1">{a.tema}</p>
                </div>
                {a.estado === 'Pendiente' ? (
                  <button onClick={() => resolverAsesoria(a.id)} className="bg-white text-black text-xs font-bold py-2 rounded-lg hover:bg-gray-200">
                    Marcar como Resuelto
                  </button>
                ) : (
                  <span className="text-[10px] text-green-400 font-bold self-start">✓ Resuelto</span>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}