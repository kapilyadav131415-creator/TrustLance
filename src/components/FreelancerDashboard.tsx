"use client"
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { FACTORY_ADDRESS, FACTORY_ABI, ESCROW_ABI } from '@/src/constants/index';
import { useAppKitProvider, useAppKitAccount } from '@reown/appkit/react';
import Link from 'next/link'; // ✅ Import Link for navigation

export default function FreelancerDashboard() {
    const { address } = useAppKitAccount();
    const { walletProvider } = useAppKitProvider('eip155');
    const [myJobs, setMyJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (address && walletProvider) fetchJobs();
    }, [address, walletProvider]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const provider = new ethers.BrowserProvider(walletProvider as any);
            const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, provider);
            
            // Get total jobs from factory
            const count = await factory.getJobsCount();
            
            const jobsArr = [];
            // Loop through jobs to find where the user is the freelancer
            for (let i = 0; i < Number(count); i++) {
                const jobAddr = await factory.getJob(i);
                const escrow = new ethers.Contract(jobAddr, ESCROW_ABI, provider);
                
                // Fetching freelancer address to verify ownership
                const freelancerAddr = await escrow.freelancer();
                
                if (freelancerAddr.toLowerCase() === address?.toLowerCase()) {
                    const status = await escrow.status();
                    const totalAmount = await escrow.totalAmount();
                    
                    jobsArr.push({ 
                        address: jobAddr, 
                        status: Number(status), 
                        amount: ethers.formatEther(totalAmount),
                        id: i 
                    });
                }
            }
            setMyJobs(jobsArr);
        } catch (err) {
            console.error("Fetch Jobs Error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-black tracking-tight text-blue-500 uppercase">
                        Freelancer <span className="text-foreground">Panel</span>
                    </h2>
                    <p className="text-xs opacity-50 font-medium">Manage your active smart contract escrows</p>
                </div>
                <button 
                    onClick={fetchJobs} 
                    className="text-xs bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 px-4 py-2 rounded-lg transition border border-blue-500/20 font-bold"
                >
                    {loading ? "Syncing..." : "Refresh Data"}
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="h-48 glass-card animate-pulse bg-white/5"></div>
                    <div className="h-48 glass-card animate-pulse bg-white/5"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {myJobs.length > 0 ? myJobs.map((job) => (
                        <div key={job.address} className="glass-card p-6 border-r-4 border-blue-500 group relative overflow-hidden">
                            {/* Decorative background circle */}
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
                            
                            <p className="text-[10px] font-mono opacity-40 mb-3 truncate bg-black/20 p-1 rounded inline-block">
                                {job.address}
                            </p>
                            
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <p className="text-[10px] opacity-40 uppercase font-black tracking-widest mb-1">Escrow Balance</p>
                                    <p className="text-2xl font-black text-blue-500">{job.amount} <span className="text-sm">ETH</span></p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest border ${
                                        job.status === 0 
                                        ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' 
                                        : 'bg-green-500/10 text-green-400 border-green-500/20'
                                    }`}>
                                        {["ACTIVE", "COMPLETED", "DISPUTED", "REFUNDED", "CANCELLED"][job.status] || "UNKNOWN"}
                                    </span>
                                </div>
                            </div>
                            
                            {/* ✅ Link added to navigate to Job Details page */}
                            <Link href={`/jobs/${job.address}`}>
                                <button className="w-full py-4 bg-white/5 dark:bg-white/10 hover:bg-blue-600 hover:text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all border border-white/5 shadow-lg shadow-black/20">
                                    View & Submit Milestones
                                </button>
                            </Link>
                        </div>
                    )) : (
                        <div className="col-span-full py-20 text-center glass-card border-dashed border-2 opacity-50">
                            <p className="text-4xl mb-4">📂</p>
                            <p className="font-bold uppercase tracking-widest text-sm">No contracts found for your address</p>
                            <p className="text-xs mt-2 italic">Connect the wallet assigned as freelancer</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}