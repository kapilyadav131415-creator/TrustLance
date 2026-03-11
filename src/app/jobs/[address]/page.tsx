"use client"
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import Navbar from '@/src/components/Navbar';
import { ESCROW_ABI, ORACLE_ABI, ORACLE_ADDRESS } from '@/src/constants/index';
import { useAppKitProvider, useAppKitAccount } from '@reown/appkit/react';

export default function JobDetails() {
  const { address: jobAddress } = useParams();
  const { address: userAddress } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider('eip155');
  
  const [jobData, setJobData] = useState<any>(null);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (walletProvider) {
      loadJobData();
      // Optional: Add a listener to refresh data on contract events
    }
  }, [walletProvider, jobAddress]);

  async function loadJobData() {
    try {
      const provider = new ethers.BrowserProvider(walletProvider as any);
      const contract = new ethers.Contract(jobAddress as string, ESCROW_ABI, provider);
      
      const [client, freelancer, status, mCount] = await Promise.all([
        contract.client(),
        contract.freelancer(),
        contract.status(),
        contract.milestoneCount()
      ]);

      const mList = [];
      for (let i = 0; i < Number(mCount); i++) {
        const m = await contract.milestones(i);
        mList.push({
          desc: m.description,
          amount: ethers.formatEther(m.amount),
          status: Number(m.status), // 0: Pending, 1: Submitted, 2: Approved, 3: Rejected
          proof: m.proofHash
        });
      }

      setJobData({ client, freelancer, status: Number(status) });
      setMilestones(mList);
    } catch (err) {
      console.error("Load Error:", err);
    } finally {
      setLoading(false);
    }
  }
const handleAction = async (index: number, action: 'submit' | 'approve' | 'dispute') => {
  if (!walletProvider) return;
  setActionLoading(true);
  
  try {
    const provider = new ethers.BrowserProvider(walletProvider as any);
    const signer = await provider.getSigner();
    // Use the escrow contract address
    const contract = new ethers.Contract(jobAddress as string, ESCROW_ABI, signer);
    
    let tx;
    if (action === 'submit') {
      const proof = prompt("Enter Proof Link (GitHub/IPFS):");
      if (!proof) throw new Error("Proof is required");
      tx = await contract.submitMilestone(index, proof);
    } else if (action === 'approve') {
      const ratingInput = prompt("Rate freelancer performance (1-5):", "5");
      const rating = parseInt(ratingInput || "5");
      
      if (rating < 1 || rating > 5) {
        alert("Rating must be between 1 and 5");
        return;
      }

      // 💡 Gas limit manually set karne se kabhi-kabhi estimation error solve ho jata hai
      tx = await contract.approveMilestone(index, rating, {
        gasLimit: 300000 
      });
    } else if (action === 'dispute') {
      const reason = prompt("Enter the reason for dispute:");
      if (!reason) throw new Error("Reason is required");
      tx = await contract.raiseDispute(index, reason);
    }
    
    if (tx) {
      const receipt = await tx.wait();
      alert("Transaction Successful!");
      loadJobData();
    }
  } catch (err: any) {
    console.error("Action Error Details:", err);
    // 💡 Error parsing for better debugging
    if (err.message.includes("Only client")) {
      alert("Error: Only the Client who created this job can approve it.");
    } else if (err.message.includes("Milestone not submitted")) {
      alert("Error: Freelancer must submit work before you can approve.");
    } else {
      alert("Transaction Failed! Make sure you are the Client and have enough ETH for gas.");
    }
  } finally {
    setActionLoading(false);
  }
};

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      <div className="container mx-auto px-6 py-12">
        {loading ? (
          <div className="animate-pulse space-y-4">
             <div className="h-12 bg-white/5 rounded-xl w-1/4"></div>
             <div className="h-64 bg-white/5 rounded-2xl"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-8">
              <div className="glass-card p-8">
                <h1 className="text-3xl font-black mb-8 flex items-center gap-3">
                   <span className="w-1.5 h-8 bg-blue-500 rounded-full"></span>
                   Project Workspace
                </h1>

                {/* Dispute Alert Banner */}
                {jobData.status === 2 && (
                  <div className="mb-8 p-6 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4">
                    <div className="text-3xl">⚖️</div>
                    <div>
                      <h4 className="font-black text-orange-500 uppercase text-xs tracking-widest">Dispute in Progress</h4>
                      <p className="text-xs opacity-70 mt-1">The AI Oracle is currently reviewing the evidence. Funds are locked until a verdict is reached.</p>
                    </div>
                  </div>
                )}
                
                <div className="space-y-6">
                  {milestones.map((m, idx) => (
                    <div key={idx} className={`p-6 rounded-2xl border transition-all duration-300 ${
                      m.status === 2 ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/10'
                    }`}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-bold text-lg">{m.desc}</p>
                          <p className="text-blue-500 font-mono font-bold">{m.amount} ETH</p>
                        </div>
                        <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border ${
                          m.status === 2 ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                          m.status === 1 ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 
                          'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                        }`}>
                          {["Pending", "Submitted", "Approved", "Rejected"][m.status]}
                        </span>
                      </div>

                      {/* AI Verification Section */}
                      {m.status === 1 && jobData.status !== 2 && (
                        <div className="mb-4 flex items-center gap-3 p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                          <div className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative rounded-full h-2 w-2 bg-blue-500"></span>
                          </div>
                          <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.1em]">AI Oracle: Verifying Proof...</span>
                        </div>
                      )}

                      {m.proof && (
                        <div className="mb-4 p-3 bg-black/20 rounded-lg border border-white/5 overflow-hidden">
                           <p className="text-[9px] opacity-40 uppercase font-bold mb-1">Submission Proof</p>
                           <p className="text-xs font-mono truncate text-blue-300/80">{m.proof}</p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-3 mt-6">
                        {userAddress?.toLowerCase() === jobData?.freelancer.toLowerCase() && m.status === 0 && jobData.status === 0 && (
                          <button 
                            disabled={actionLoading}
                            onClick={() => handleAction(idx, 'submit')} 
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-[11px] py-3 rounded-xl font-black transition-all shadow-lg shadow-blue-500/20"
                          >
                            {actionLoading ? "SUBMITTING..." : "SUBMIT WORK"}
                          </button>
                        )}
                        {userAddress?.toLowerCase() === jobData?.client.toLowerCase() && m.status === 1 && jobData.status === 0 && (
                          <button 
                            disabled={actionLoading}
                            onClick={() => handleAction(idx, 'approve')} 
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white text-[11px] py-3 rounded-xl font-black transition-all shadow-lg shadow-green-500/20"
                          >
                            {actionLoading ? "RELEASING..." : "APPROVE & PAY"}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Details */}
            <div className="lg:col-span-4 space-y-6">
               <div className="glass-card p-6 border-t-4 border-blue-500">
                 <h3 className="font-bold mb-4 opacity-40 uppercase text-[10px] tracking-widest">Contract Status</h3>
                 <p className="text-4xl font-black text-foreground">
                   {["Active", "Completed", "Disputed", "Refunded", "Cancelled"][jobData.status]}
                 </p>
                 <div className="mt-8 space-y-4 pt-6 border-t border-white/5">
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] opacity-40 uppercase font-bold">Client Address</span>
                       <span className="font-mono text-xs text-blue-400 truncate">{jobData.client}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] opacity-40 uppercase font-bold">Freelancer Address</span>
                       <span className="font-mono text-xs text-blue-400 truncate">{jobData.freelancer}</span>
                    </div>
                 </div>
               </div>

               {/* Dispute Action Area */}
               {jobData.status === 0 && (
                 <div className="glass-card p-6 border-l-4 border-red-500/50">
                    <h3 className="text-red-500 font-black text-xs uppercase tracking-widest mb-2">Dispute Center</h3>
                    <p className="text-[11px] opacity-50 mb-6">If the work doesn't meet the standards, escalate it to the AI Oracle for arbitration.</p>
                    <button 
                      disabled={actionLoading}
                      onClick={() => handleAction(0, 'dispute')}
                      className="w-full py-4 bg-red-500/5 border border-red-500/20 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all font-black text-xs tracking-widest"
                    >
                      TRIGGER AI JUDGE
                    </button>
                 </div>
               )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}