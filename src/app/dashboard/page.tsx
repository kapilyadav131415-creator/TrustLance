"use client"
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import Navbar from '@/src/components/Navbar';
import ReputationCard from '@/src/components/ReputationCard';
import { useAppKitAccount, useAppKitProvider } from '@reown/appkit/react';
import { REPUTATION_ADDRESS, REPUTATION_ABI, FACTORY_ADDRESS, FACTORY_ABI, ESCROW_ABI } from '@/src/constants/index';
import Link from 'next/link';

export default function UserDashboard() {
  const { address } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider('eip155');
  
  const [stats, setStats] = useState({
    jobsDone: 0,
    totalEarned: "0.0",
    activeEscrows: 0
  });
  const [myInvolvedJobs, setMyInvolvedJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (address && walletProvider) fetchRealStats();
  }, [address, walletProvider]);

  async function fetchRealStats() {
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const repContract = new ethers.Contract(REPUTATION_ADDRESS, REPUTATION_ABI, provider);
      const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
      
      const [repData, totalGlobalJobs] = await Promise.all([
        repContract.getFreelancerStats(address),
        factory.getJobsCount()
      ]);
      
      let involvedJobs = [];
      let activeCount = 0;

      // Scanning all jobs (Optimized for Hackathon scale)
      for(let i = 0; i < Number(totalGlobalJobs); i++) {
         const jobAddr = await factory.getJob(i);
         const escrow = new ethers.Contract(jobAddr, ESCROW_ABI, provider);
         const [client, freelancer, status, totalAmount] = await Promise.all([
             escrow.client(),
             escrow.freelancer(),
             escrow.status(),
             escrow.totalAmount()
         ]);
         
         const userIsClient = client.toLowerCase() === address?.toLowerCase();
         const userIsFreelancer = freelancer.toLowerCase() === address?.toLowerCase();

         if (userIsClient || userIsFreelancer) {
            if (Number(status) === 0) activeCount++;
            
            involvedJobs.push({
                address: jobAddr,
                role: userIsClient ? "Client" : "Freelancer",
                status: Number(status),
                amount: ethers.formatEther(totalAmount),
                otherParty: userIsClient ? freelancer : client
            });
         }
      }

      setMyInvolvedJobs(involvedJobs.reverse()); // Newest first
      setStats({
        jobsDone: Number(repData.completedJobs),
        totalEarned: ethers.formatEther(repData.totalEarnings),
        activeEscrows: activeCount
      });
    } catch (err) {
      console.error("Dashboard Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-500/30">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <header className="mb-10 flex justify-between items-end">
            <div>
                <h1 className="text-4xl font-black tracking-tight">Your <span className="text-blue-500">Command Center</span></h1>
                <p className="text-[10px] opacity-40 font-mono mt-1 uppercase tracking-widest">Connected: {address}</p>
            </div>
            <button onClick={fetchRealStats} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">
                {loading ? "Syncing..." : "Refresh Terminal"}
            </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
          <div className="lg:col-span-1">
            <ReputationCard userAddress={address as string} />
          </div>
          <StatCard title="Projects Completed" value={loading ? "..." : stats.jobsDone} sub="Total history" color="text-purple-500" />
          <StatCard title="Total Revenue" value={loading ? "..." : `${stats.totalEarned} ETH`} sub="On-chain earnings" color="text-green-500" />
          <StatCard title="Active Contracts" value={loading ? "..." : stats.activeEscrows} sub="Currently locked" color="text-blue-500" />
        </div>

        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
            Active Participations
        </h2>

        {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-40 glass-card animate-pulse"></div>
                <div className="h-40 glass-card animate-pulse"></div>
            </div>
        ) : myInvolvedJobs.length === 0 ? (
            <div className="glass-card p-20 text-center opacity-30 border-dashed border-2">
                <p className="text-sm italic uppercase tracking-widest">No active smart contracts found for this session.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myInvolvedJobs.map((job) => (
                    <Link href={`/jobs/${job.address}`} key={job.address}>
                        <div className={`glass-card p-6 border-l-4 transition-all hover:scale-[1.02] ${job.role === 'Client' ? 'border-purple-500' : 'border-blue-500'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <span className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter ${job.role === 'Client' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'}`}>
                                    {job.role}
                                </span>
                                <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                                    {["ACTIVE", "COMPLETED", "DISPUTED"][job.status] || "OTHER"}
                                </span>
                            </div>
                            
                            <h3 className="font-bold text-sm mb-1 truncate opacity-80">Escrow: {job.address}</h3>
                            <p className="text-2xl font-black mb-4">{job.amount} <span className="text-sm font-normal opacity-40 text-blue-500">ETH</span></p>
                            
                            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                                <p className="text-[9px] opacity-40 uppercase font-bold tracking-widest">
                                    {job.role === 'Client' ? 'Freelancer' : 'Client'}: {job.otherParty.slice(0,6)}...
                                </p>
                                <span className="text-[10px] text-blue-500 font-black">MANAGE ➔</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, sub, color }: any) {
  return (
    <div className="glass-card p-6 relative overflow-hidden group">
      <div className="absolute -right-4 -bottom-4 text-7xl opacity-5 font-black group-hover:scale-110 transition-transform">{value}</div>
      <p className="text-[10px] opacity-40 uppercase font-black tracking-widest mb-1">{title}</p>
      <p className={`text-3xl font-black ${color}`}>{value}</p>
      <p className="text-[9px] opacity-30 mt-2 uppercase font-bold tracking-tighter">{sub}</p>
    </div>
  );
}