"use client";
// import { ReactNode } from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-black/5 dark:border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/20">
          TL
        </div>
        <span className="text-xl font-black tracking-tight hidden sm:block">
          Trust<span className="text-blue-500 font-medium">Lance</span>
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex gap-8 items-center bg-black/5 dark:bg-white/5 px-6 py-2 rounded-md border border-black/5 dark:border-white/5">
        <Link href="/" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition">Create</Link>
        <Link href="/dashboard" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition">Dashboard</Link>
        <Link href="/gigs" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition">Marketplace</Link>
        <Link href="/gigs/leaderboard" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition">Leaderboard</Link>
        <Link href="/about" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition">About</Link>
        <Link href="/blockchain" className="text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition">BlockChain</Link>
      </div>

      {/* Wallet Connect Button */}
      <div className="flex items-center gap-4">
        {/* Is tag se Reown ka official modern modal button render hota hai */}
        <appkit-button balance="show" /> 
      </div>
    </header>
  );
}