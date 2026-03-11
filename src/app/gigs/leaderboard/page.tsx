"use client"
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import Navbar from '@/src/components/Navbar';
import { REPUTATION_ADDRESS, REPUTATION_ABI, FACTORY_ADDRESS, FACTORY_ABI, ESCROW_ABI } from '@/src/constants/index';
import { useAppKitProvider } from '@reown/appkit/react';
import Link from 'next/link';
export default function Leaderboard() {
  const { walletProvider } = useAppKitProvider('eip155');
  const [topFreelancers, setTopFreelancers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (walletProvider) fetchLeaderboardData();
  }, [walletProvider]);

  async function fetchLeaderboardData() {
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
      const reputation = new ethers.Contract(REPUTATION_ADDRESS, REPUTATION_ABI, provider);
      
      const jobCount = await factory.getJobsCount();
      const addresses = new Set<string>();

      // 1. Get all unique freelancer addresses from existing jobs
      for (let i = 0; i < Number(jobCount); i++) {
        const jobAddr = await factory.getJob(i);
        const escrow = new ethers.Contract(jobAddr, ESCROW_ABI, provider);
        const fAddr = await escrow.freelancer();
        addresses.add(fAddr);
      }

      // 2. Fetch stats for each unique freelancer
      const leaderboard = [];
      for (let fAddr of Array.from(addresses)) {
        const stats = await reputation.getFreelancerStats(fAddr);
        const avgRating = await reputation.getAverageRating(fAddr);
        
        leaderboard.push({
          address: fAddr,
          rating: Number(avgRating),
          completed: Number(stats.completedJobs),
          earnings: ethers.formatEther(stats.totalEarnings),
          disputesLost: Number(stats.disputesLost)
        });
      }

      // 3. Sort by Rating then by Completed Jobs
      leaderboard.sort((a, b) => b.rating - a.rating || b.completed - a.completed);
      setTopFreelancers(leaderboard);
    } catch (err) {
      console.error("Leaderboard Error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-black mb-4">Elite <span className="text-blue-500">Talent</span></h1>
          <p className="opacity-50 max-w-lg mx-auto uppercase text-xs font-bold tracking-[0.3em]">
            Verified On-Chain Reputation & Performance
          </p>
        </header>

        {loading ? (
          <div className="space-y-4 max-w-4xl mx-auto">
            {[1, 2, 3].map(i => <div key={i} className="h-20 glass-card animate-pulse" />)}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-4">
            {topFreelancers.map((f, index) => (
              <div key={f.address} className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-blue-500/30 transition-all group">
                <div className="flex items-center gap-6">
                  <div className="text-3xl font-black opacity-20 group-hover:opacity-100 transition-opacity">
                    #{index + 1}
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg">
                    {f.address.slice(2, 4).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-mono text-sm text-blue-400">{f.address.slice(0, 6)}...{f.address.slice(-4)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-500 text-sm">★ {f.rating.toFixed(1)}</span>
                      <span className="text-[10px] opacity-40 uppercase font-black tracking-widest">Rating</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-10 text-center">
                  <div>
                    <p className="text-lg font-black">{f.completed}</p>
                    <p className="text-[9px] opacity-40 uppercase font-bold">Jobs Done</p>
                  </div>
                  <div>
                    <p className="text-lg font-black text-green-500">{f.earnings} ETH</p>
                    <p className="text-[9px] opacity-40 uppercase font-bold">Total Earned</p>
                  </div>
                  {f.disputesLost > 0 && (
                    <div className="hidden sm:block">
                      <p className="text-lg font-black text-red-500">{f.disputesLost}</p>
                      <p className="text-[9px] opacity-40 uppercase font-bold text-red-500/50">Disputes Lost</p>
                    </div>
                  )}
                </div>
<Link href={`/profile/${f.address}`}>
  <button className="bg-white/5 border border-white/10 px-6 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 hover:text-white transition-all uppercase">
    View Profile
  </button>
</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}