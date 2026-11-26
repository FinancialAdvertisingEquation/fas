'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from './lib/supabase';
import { User } from '@supabase/supabase-js';

export const PLANES = {
  Sable: { costo: 0, metaSemanal: 2000, tareasDiarias: 2, porcentajeRetorno: 0, beneficios: ["Catálogo base", "2 tareas diarias"] },
  Ivory: { costo: 10, metaSemanal: 1500, tareasDiarias: 3, porcentajeRetorno: 15, beneficios: ["Tareas Premium", "3 tareas diarias", "Multiplicador 1.15x"] },
  Aurum: { costo: 25, metaSemanal: 4500, tareasDiarias: 4, porcentajeRetorno: 18, beneficios: ["Tareas VIP", "4 tareas diarias", "Eventos virtuales"] },
  Platine: { costo: 50, metaSemanal: 10000, tareasDiarias: 5, porcentajeRetorno: 20, beneficios: ["Tareas VIP+", "5 tareas diarias", "Eventos presenciales"] },
  Noir: { costo: 100, metaSemanal: 22000, tareasDiarias: 6, porcentajeRetorno: 22, beneficios: ["Acceso anticipado", "6 tareas diarias", "Concierge"] },
  Sovereign: { costo: 200, metaSemanal: 50000, tareasDiarias: 8, porcentajeRetorno: 25, beneficios: ["Campañas exclusivas", "8 tareas diarias", "Asesoría 1 a 1"] },
  Imperium: { costo: 400, metaSemanal: 120000, tareasDiarias: 10, porcentajeRetorno: 30, beneficios: ["Todo incluido", "10 tareas diarias", "Consejo asesor"] },
};

export const formatMoney = (amount: number) => {
  return '$' + new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
};

export const getDiasParaPago = () => {
  const hoy = new Date();
  const diaSemana = hoy.getDay(); 
  return diaSemana === 0 ? 0 : 7 - diaSemana;
};

export type UserAdminDB = {
  id: string;
  email: string;
  plan: keyof typeof PLANES;
  balance_ecus: number;
  weekly_earnings: number;
};

export type Retiro = { id: string; userEmail: string; monto: number; estado: 'Pendiente' | 'Pagado' };
export type Asesoria = { id: string; userEmail: string; tema: string; estado: 'Pendiente' | 'Resuelta' };

type UserContextType = {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  planActual: keyof typeof PLANES;
  saldoTotal: number;
  gananciaSemanal: number;
  tareasCompletadasHoy: number;
  metaSemanal: number;
  activeWallet: string | null;
  completarTarea: (recompensa: number) => Promise<void>;
  solicitarPlan: (nuevoPlan: keyof typeof PLANES) => Promise<void>;
  reclamarBonoTelegram: () => Promise<void>;
  logout: () => Promise<void>;
  
  // Admin Tools
  usuariosDB: UserAdminDB[];
  fetchUsuariosDB: () => Promise<void>;
  actualizarPlanUsuario: (id: string, plan: keyof typeof PLANES) => Promise<void>;
  retiros: Retiro[];
  aprobarRetiro: (id: string) => void;
  asesorias: Asesoria[];
  resolverAsesoria: (id: string) => void;
  forzarRotacionBilletera: () => Promise<void>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  
  const [planActual, setPlanActual] = useState<keyof typeof PLANES>('Sable');
  const [saldoTotal, setSaldoTotal] = useState(0);
  const [gananciaSemanal, setGananciaSemanal] = useState(0);
  const [tareasCompletadasHoy, setTareasCompletadasHoy] = useState(0);
  const [activeWallet, setActiveWallet] = useState<string | null>(null);

  // Estados de Admin
  const [usuariosDB, setUsuariosDB] = useState<UserAdminDB[]>([]);
  const [retiros, setRetiros] = useState<Retiro[]>([
    { id: '1', userEmail: 'juan@test.com', monto: 15.00, estado: 'Pendiente' },
    { id: '2', userEmail: 'maria@test.com', monto: 50.00, estado: 'Pendiente' },
  ]);
  const [asesorias, setAsesorias] = useState<Asesoria[]>([
    { id: 'a1', userEmail: 'maria@test.com', tema: 'Cómo retirar a Binance', estado: 'Pendiente' },
  ]);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      if (session?.user) await fetchProfile(session.user.id);
      setLoading(false);
    };
    getSession();
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) await fetchProfile(session.user.id);
      else resetUserData();
      setLoading(false);
    });
    return () => authListener.subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (data) {
      setPlanActual(data.plan as keyof typeof PLANES);
      setSaldoTotal(data.balance_ecus || 0);
      setGananciaSemanal(data.weekly_earnings || 0);
      setTareasCompletadasHoy(data.tasks_completed_today || 0);
    }
  };

  const resetUserData = () => {
    setPlanActual('Sable'); setSaldoTotal(0); setGananciaSemanal(0); setTareasCompletadasHoy(0);
  };

  const completarTarea = async (recompensa: number) => {
    if (!user) return;
    const nuevoSaldo = saldoTotal + recompensa;
    const nuevaGanancia = gananciaSemanal + recompensa;
    const nuevasTareas = tareasCompletadasHoy + 1;
    setSaldoTotal(nuevoSaldo); setGananciaSemanal(nuevaGanancia); setTareasCompletadasHoy(nuevasTareas);
    await supabase.from('profiles').update({ balance_ecus: nuevoSaldo, weekly_earnings: nuevaGanancia, tasks_completed_today: nuevasTareas }).eq('id', user.id);
  };

  const solicitarPlan = async (nuevoPlan: keyof typeof PLANES) => {
    if (!user) return;
    setPlanActual(nuevoPlan);
    await supabase.from('profiles').update({ plan: nuevoPlan }).eq('id', user.id);
    alert(`Has activado el plan ${nuevoPlan}.`);
  };

  const reclamarBonoTelegram = async () => {
    if (!user) return;
    const nuevoSaldo = saldoTotal + 5000; 
    setSaldoTotal(nuevoSaldo);
    await supabase.from('profiles').update({ balance_ecus: nuevoSaldo }).eq('id', user.id);
  };

  const fetchActiveWallet = async () => {
    try {
      const { data } = await supabase.from('fae_wallets').select('address').eq('is_active', true).limit(1);
      if (data && data.length > 0) setActiveWallet(data[0].address);
      else setActiveWallet('0xFEd0D23ACf9FF1F6f2f4C4B536f20E89d894669b');
    } catch { setActiveWallet('0xFEd0D23ACf9FF1F6f2f4C4B536f20E89d894669b'); }
  };

  useEffect(() => { fetchActiveWallet(); }, []);

  const logout = async () => { await supabase.auth.signOut(); };

  // --- HERRAMIENTAS DE ADMIN (EN TIEMPO REAL) ---
  
  const fetchUsuariosDB = async () => {
    try {
      const { data, error } = await supabase.from('profiles').select('*');
      if (error) {
        console.error("Error de Supabase:", error);
        return;
      }
      // Seteamos los datos reales. Si está vacío, el array será vacío.
      setUsuariosDB(data as UserAdminDB[] || []);
    } catch (err) {
      console.error("Error de red:", err);
    }
  };

  const actualizarPlanUsuario = async (id: string, plan: keyof typeof PLANES) => {
    await supabase.from('profiles').update({ plan }).eq('id', id);
    setUsuariosDB(prev => prev.map(u => u.id === id ? { ...u, plan } : u));
    alert('Plan actualizado correctamente');
  };

  const aprobarRetiro = (id: string) => {
    setRetiros(prev => prev.map(r => r.id === id ? { ...r, estado: 'Pagado' } : r));
    alert('Retiro marcado como pagado');
  };

  const resolverAsesoria = (id: string) => {
    setAsesorias(prev => prev.map(a => a.id === id ? { ...a, estado: 'Resuelta' } : a));
  };

  const forzarRotacionBilletera = async () => {
    alert('Simulación: Pasando a la siguiente billetera en la lista...');
    setActiveWallet('0x0D77858a2D03EeE1525979b75c32a44F677863a5');
  };

  return (
    <UserContext.Provider value={{
      user, loading, isAdmin, setIsAdmin, planActual, saldoTotal, gananciaSemanal, tareasCompletadasHoy,
      metaSemanal: PLANES[planActual].metaSemanal, activeWallet,
      completarTarea, solicitarPlan, reclamarBonoTelegram, logout,
      usuariosDB, fetchUsuariosDB, actualizarPlanUsuario,
      retiros, aprobarRetiro, asesorias, resolverAsesoria, forzarRotacionBilletera
    }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser debe usarse dentro de UserProvider');
  return context;
};