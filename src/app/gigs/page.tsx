"use client"
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import Navbar from '@/src/components/Navbar';
import { FACTORY_ADDRESS, FACTORY_ABI, ESCROW_ABI } from '@/src/constants/index';
import { useAppKitProvider } from '@reown/appkit/react';
import Link from 'next/link';

export default function Marketplace() {
  const { walletProvider } = useAppKitProvider('eip155');
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (walletProvider) fetchAllJobs();
  }, [walletProvider]);

  async function fetchAllJobs() {
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
      const count = await factory.getJobsCount();
      
      const tempJobs = [];
      for (let i = 0; i < Number(count); i++) {
        const addr = await factory.getJob(i);
        const escrow = new ethers.Contract(addr, ESCROW_ABI, provider);
        const [client, amount, status, mCount] = await Promise.all([
          escrow.client(),
          escrow.totalAmount(),
          escrow.status(),
          escrow.milestoneCount()
        ]);

        tempJobs.push({ 
          addr, 
          client, 
          amount: ethers.formatEther(amount), 
          status: Number(status),
          milestones: Number(mCount),
          id: i 
        });
      }
      setJobs(tempJobs.reverse()); // Latest jobs first
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // Helper for professional titles
  const getJobTitle = (id: number) => {
    const titles = [
      "DeFi Protocol Architecture",
      "Fullstack Web3 Integration",
      "Smart Contract Security Audit",
      "NFT Marketplace Frontend",
      "L2 Scaling Solution Dev",
      "DAO Governance Setup"
    ];
    return titles[id % titles.length];
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative border-b border-white/5 bg-gradient-to-b from-blue-600/5 to-transparent">
        <div className="container mx-auto px-6 py-16">
          <h1 className="text-5xl font-black tracking-tight mb-4">
            Service <span className="text-blue-500">Marketplace</span>
          </h1>
          <p className="opacity-50 max-w-xl text-sm leading-relaxed uppercase tracking-[0.2em] font-bold">
            Explore and participate in cryptographically secured work contracts.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 glass-card animate-pulse bg-white/5 rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.length > 0 ? jobs.map((job) => (
              <Link href={`/jobs/${job.addr}`} key={job.addr}>
                <div className="glass-card group p-8 rounded-3xl border border-white/5 hover:border-blue-500/40 transition-all duration-500 hover:translate-y-[-4px] relative overflow-hidden">
                  
                  {/* Status Indicator */}
                  <div className="absolute top-0 right-0 p-4">
                    <span className={`text-[9px] px-2 py-1 rounded-full font-black tracking-tighter uppercase ${
                      job.status === 0 ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-400'
                    }`}>
                      ● {job.status === 0 ? "Open for Work" : "Closed"}
                    </span>
                  </div>

                  <div className="flex flex-col h-full">
                    <div className="mb-6">
                      <p className="text-[10px] font-mono text-blue-500 opacity-80 mb-2 tracking-widest uppercase font-bold">
                        ESCROW: {job.addr.slice(0, 6)}...{job.addr.slice(-4)}
                      </p>
                      <h3 className="text-2xl font-black group-hover:text-blue-400 transition-colors leading-tight">
                        {getJobTitle(job.id)}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                      <div>
                        <p className="text-[10px] opacity-40 uppercase font-black tracking-widest mb-1">Budget</p>
                        <p className="text-xl font-black text-foreground">
                          {job.amount} <span className="text-blue-500 text-sm">ETH</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] opacity-40 uppercase font-black tracking-widest mb-1">Phases</p>
                        <p className="text-lg font-black">{job.milestones}</p>
                      </div>
                    </div>

                    {/* Metadata Tags */}
                    <div className="flex gap-2 mt-6">
                       <span className="text-[9px] bg-white/5 px-2 py-1 rounded-md font-bold text-white/60">Solidity</span>
                       <span className="text-[9px] bg-white/5 px-2 py-1 rounded-md font-bold text-white/60">High Priority</span>
                    </div>

                    {/* Client Info */}
                    <div className="mt-6 flex items-center gap-3">
                       <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600" />
                       <p className="text-[10px] opacity-40 font-mono truncate">
                          Client: {job.client}
                       </p>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="col-span-full py-32 text-center glass-card border-dashed border-2 opacity-50">
                <p className="text-2xl font-black mb-2 uppercase tracking-widest">No Gigs Found</p>
                <p className="text-xs opacity-60">Be the first to create a secure job contract.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}