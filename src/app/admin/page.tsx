"use client"
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import Navbar from '@/src/components/Navbar';
import { FACTORY_ADDRESS, FACTORY_ABI } from '@/src/constants/index';
import { useAppKitProvider, useAppKitAccount } from '@reown/appkit/react';

export default function AdminPortal() {
  const { address } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider('eip155');
  
  const [stats, setStats] = useState({ totalJobs: 0, platformFee: 0, feeCollector: '' });
  const [newFee, setNewFee] = useState('');
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (walletProvider && address) checkAdminAndFetch();
  }, [walletProvider, address]);

  async function checkAdminAndFetch() {
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
      
      // Check if user has DEFAULT_ADMIN_ROLE
      const adminRole = await factory.DEFAULT_ADMIN_ROLE();
      const hasRole = await factory.hasRole(adminRole, address);
      setIsAdmin(hasRole);

      if (hasRole) {
        const [count, fee, collector] = await Promise.all([
          factory.getJobsCount(),
          factory.platformFee(),
          factory.feeCollector()
        ]);
        setStats({ 
          totalJobs: Number(count), 
          platformFee: Number(fee) / 100, // Basis points to percentage
          feeCollector: collector 
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const updateFee = async () => {
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const signer = await provider.getSigner();
      const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, signer);
      
      const tx = await factory.setPlatformFee(Number(newFee) * 100); // Back to basis points
      await tx.wait();
      alert("Platform Fee Updated!");
      checkAdminAndFetch();
    } catch (err) {
      alert("Only Admins can change settings");
    }
  };

  if (!isAdmin && !loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center glass-card p-12 border-red-500/20">
        <h1 className="text-4xl font-black text-red-500 mb-4">ACCESS DENIED</h1>
        <p className="opacity-50 uppercase tracking-widest text-xs">This area is reserved for TrustLance Governance</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tight">Platform <span className="text-blue-500">Governance</span></h1>
          <p className="opacity-50 mt-2 font-mono text-sm">Factory: {FACTORY_ADDRESS}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <AdminStatCard title="Total Escrows" value={stats.totalJobs} color="text-blue-500" />
          <AdminStatCard title="Current Fee" value={`${stats.platformFee}%`} color="text-green-500" />
          <AdminStatCard title="Active Network" value="Sepolia" color="text-purple-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Settings Card */}
          <div className="glass-card p-8 border-t-4 border-blue-500">
            <h3 className="text-xl font-bold mb-6">Global Settings</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold opacity-40 uppercase mb-2">Update Platform Fee (%)</label>
                <div className="flex gap-4">
                  <input 
                    type="number" 
                    className="flex-1 bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder="e.g. 2.5"
                    onChange={(e) => setNewFee(e.target.value)}
                  />
                  <button onClick={updateFee} className="bg-blue-600 px-8 rounded-xl font-bold text-sm hover:bg-blue-700 transition">Update</button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold opacity-40 uppercase mb-2">Fee Collector Address</label>
                <div className="p-4 bg-black/20 rounded-xl border border-white/5 font-mono text-xs opacity-70">
                  {stats.feeCollector}
                </div>
              </div>
            </div>
          </div>

          {/* System Logs / Info */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6">Security & Roles</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-sm opacity-70">Admin Role</span>
                <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded font-bold">ACTIVE</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-sm opacity-70">Fee Setter Role</span>
                <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded font-bold">ACTIVE</span>
              </div>
              <p className="text-[10px] opacity-30 mt-4 italic">Note: Only the wallet that deployed the contract can access these settings initially.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminStatCard({ title, value, color }: any) {
  return (
    <div className="glass-card p-8 relative overflow-hidden group">
      <div className="absolute -right-4 -bottom-4 text-8xl opacity-5 font-black group-hover:scale-110 transition-transform">{value}</div>
      <p className="text-xs font-black opacity-40 uppercase tracking-widest mb-2">{title}</p>
      <p className={`text-4xl font-black ${color}`}>{value}</p>
    </div>
  );
}