"use client"
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { REPUTATION_ADDRESS, REPUTATION_ABI } from '@/src/constants/index';
import { useAppKitProvider } from '@reown/appkit/react';

export default function ReputationCard({ userAddress }: { userAddress: string }) {
  const { walletProvider } = useAppKitProvider('eip155');
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (walletProvider && userAddress) fetchStats();
  }, [walletProvider, userAddress]);

  async function fetchStats() {
    const provider = new ethers.BrowserProvider(walletProvider as any);
    const contract = new ethers.Contract(REPUTATION_ADDRESS, REPUTATION_ABI, provider);
    const data = await contract.getFreelancerStats(userAddress);
    const avgRating = await contract.getAverageRating(userAddress);
    
    setStats({
      rating: Number(avgRating),
      jobs: Number(data.completedJobs),
      earnings: ethers.formatEther(data.totalEarnings),
      disputesLost: Number(data.disputesLost)
    });
  }

  if (!stats) return <div className="h-32 glass-card animate-pulse"></div>;

  return (
    <div className="glass-card p-6 border-b-4 border-yellow-500/50">
      <h4 className="text-[10px] font-black opacity-40 uppercase mb-4 tracking-widest">On-Chain Reputation</h4>
      <div className="flex justify-between items-end">
        <div>
          <p className="text-3xl font-black text-yellow-500">{stats.rating || '0.0'}<span className="text-sm opacity-50">/5</span></p>
          <p className="text-xs opacity-60">{stats.jobs} Jobs Completed</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-green-500">{stats.earnings} ETH</p>
          <p className="text-[10px] opacity-40 uppercase">Total Earned</p>
        </div>
      </div>
      
      {stats.disputesLost > 0 && (
        <div className="mt-4 p-2 bg-red-500/10 border border-red-500/20 rounded text-[10px] text-red-400 font-bold">
          ⚠️ {stats.disputesLost} DISPUTES LOST
        </div>
      )}
    </div>
  );
}