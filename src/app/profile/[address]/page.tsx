"use client"
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import Navbar from '@/src/components/Navbar';
import { REPUTATION_ADDRESS, REPUTATION_ABI } from '@/src/constants/index';
import { useAppKitProvider } from '@reown/appkit/react';

export default function UserProfile() {
  const { address: profileAddress } = useParams();
  const { walletProvider } = useAppKitProvider('eip155');
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (walletProvider) fetchProfileData();
  }, [walletProvider, profileAddress]);

  async function fetchProfileData() {
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const contract = new ethers.Contract(REPUTATION_ADDRESS, REPUTATION_ABI, provider);
      
      const data = await contract.getFreelancerStats(profileAddress as string);
      const avgRating = await contract.getAverageRating(profileAddress as string);
      
      setStats({
        rating: Number(avgRating),
        completed: Number(data.completedJobs),
        earnings: ethers.formatEther(data.totalEarnings),
        disputes: Number(data.disputesLost)
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        {loading ? (
          <div className="animate-pulse h-96 glass-card"></div>
        ) : (
          <div className="max-w-5xl mx-auto">
            {/* Profile Header */}
            <div className="glass-card p-10 mb-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl -z-10"></div>
               
               <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center text-5xl font-black text-white shadow-2xl">
                 {profileAddress?.toString().slice(2, 4).toUpperCase()}
               </div>

               <div className="flex-1 text-center md:text-left">
                 <h1 className="text-sm font-mono text-blue-400 mb-2">{profileAddress}</h1>
                 <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <Badge label="Average Rating" value={`★ ${stats.rating.toFixed(1)}`} color="text-yellow-500" />
                    <Badge label="Experience" value={`${stats.completed} Jobs`} color="text-blue-400" />
                    <Badge label="Reputation" value={stats.rating > 4 ? "Elite" : "Pro"} color="text-green-400" />
                 </div>
               </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatBox title="Total Revenue" value={`${stats.earnings} ETH`} sub="On-chain Earnings" />
              <StatBox title="Success Rate" value={`${stats.disputes === 0 ? '100%' : '90%'}`} sub="Dispute History" />
              <StatBox title="Trust Score" value={stats.rating * 20 + "%"} sub="Platform Reliability" />
            </div>

            {/* Portfolio Placeholder */}
            <div className="mt-12 glass-card p-8">
               <h3 className="text-xl font-bold mb-6">Verified History</h3>
               <p className="opacity-40 italic text-sm">Blockchain-verified work history and smart contract interactions will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Badge({ label, value, color }: any) {
  return (
    <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
      <p className="text-[10px] opacity-40 uppercase font-black mb-0.5">{label}</p>
      <p className={`text-sm font-bold ${color}`}>{value}</p>
    </div>
  );
}

function StatBox({ title, value, sub }: any) {
  return (
    <div className="glass-card p-8 text-center border-b-4 border-blue-500/50">
      <p className="text-xs opacity-50 uppercase font-bold mb-2 tracking-widest">{title}</p>
      <p className="text-3xl font-black mb-1">{value}</p>
      <p className="text-[10px] opacity-30">{sub}</p>
    </div>
  );
}