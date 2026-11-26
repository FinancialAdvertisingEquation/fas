'use client';

import { Home, PlayCircle, Users, Wallet, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="fixed bottom-0 w-full max-w-md mx-auto left-0 right-0 p-4 pb-6 z-50">
      <div className="glass-card flex justify-between items-center px-4 py-3 rounded-3xl relative">
        
        <Link href="/dashboard" className={`flex flex-col items-center gap-1 transition ${isActive('/dashboard') ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          {isActive('/dashboard') && <div className="absolute -top-4 w-8 h-1 bg-gold rounded-full shadow-[0_0_10px_rgba(229,193,88,0.8)]"></div>}
          <Home size={22} className={isActive('/dashboard') ? 'text-gold' : ''} />
          <span className="text-[10px] font-semibold">INICIO</span>
        </Link>

        <Link href="/ganar" className={`flex flex-col items-center gap-1 transition ${isActive('/ganar') ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          {isActive('/ganar') && <div className="absolute -top-4 w-8 h-1 bg-gold rounded-full shadow-[0_0_10px_rgba(229,193,88,0.8)]"></div>}
          <PlayCircle size={22} className={isActive('/ganar') ? 'text-gold' : ''} />
          <span className="text-[10px] font-semibold">GANAR</span>
        </Link>

        <Link href="/equipo" className={`flex flex-col items-center gap-1 transition ${isActive('/equipo') ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          {isActive('/equipo') && <div className="absolute -top-4 w-8 h-1 bg-gold rounded-full shadow-[0_0_10px_rgba(229,193,88,0.8)]"></div>}
          <Users size={22} className={isActive('/equipo') ? 'text-gold' : ''} />
          <span className="text-[10px] font-semibold">EQUIPO</span>
        </Link>

        <Link href="/billetera" className={`flex flex-col items-center gap-1 transition ${isActive('/billetera') ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          {isActive('/billetera') && <div className="absolute -top-4 w-8 h-1 bg-gold rounded-full shadow-[0_0_10px_rgba(229,193,88,0.8)]"></div>}
          <Wallet size={22} className={isActive('/billetera') ? 'text-gold' : ''} />
          <span className="text-[10px] font-semibold">BILLETERA</span>
        </Link>

        <Link href="/perfil" className={`flex flex-col items-center gap-1 transition ${isActive('/perfil') ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
          {isActive('/perfil') && <div className="absolute -top-4 w-8 h-1 bg-gold rounded-full shadow-[0_0_10px_rgba(229,193,88,0.8)]"></div>}
          <User size={22} className={isActive('/perfil') ? 'text-gold' : ''} />
          <span className="text-[10px] font-bold">YO</span>
        </Link>

      </div>
    </div>
  );
}