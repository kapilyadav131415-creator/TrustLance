"use client";
import { useState } from 'react';
import { ethers } from 'ethers';
import { FACTORY_ADDRESS, FACTORY_ABI } from '../constants/index';
import { useAppKitProvider } from '@reown/appkit/react';

export default function CreateJobForm() {
  const { walletProvider } = useAppKitProvider('eip155');
  
  const [freelancer, setFreelancer] = useState('');
  const [milestones, setMilestones] = useState([{ desc: '', amount: '' }]);
  const [loading, setLoading] = useState(false);

  const addMilestone = () => setMilestones([...milestones, { desc: '', amount: '' }]);
  
  const removeMilestone = (index: number) => {
    if (milestones.length > 1) {
      const newM = milestones.filter((_, i) => i !== index);
      setMilestones(newM);
    }
  };

  const handleCreateJob = async () => {
    if (!walletProvider) return alert("Please connect your wallet first!");
    if (!ethers.isAddress(freelancer)) return alert("Invalid Freelancer Address!");

    setLoading(true);
    try {
      const ethersProvider = new ethers.BrowserProvider(walletProvider as any);
      const signer = await ethersProvider.getSigner();
      const factory = new ethers.Contract(FACTORY_ADDRESS, FACTORY_ABI, signer);

      // 1. Calculate Base Total
      const descriptions = milestones.map(m => m.desc);
      const amounts = milestones.map(m => ethers.parseEther(m.amount || "0"));
      const proofHashes = milestones.map(() => ""); 

      const totalMilestonesAmount = amounts.reduce((a, b) => a + b, BigInt(0));

      // 2. Fetch Platform Fee from Contract (Basis Points)
      // Contract calculation: fee = (total * platformFee) / 10000;
      const platformFeeBps = await factory.platformFee(); 
    const feeAmount = (totalMilestonesAmount * BigInt(platformFeeBps)) / BigInt(10000);

      // 3. Total requiredPayment (Base + Fee)
      const requiredPayment = totalMilestonesAmount + feeAmount;

      console.log("Milestones Total:", ethers.formatEther(totalMilestonesAmount), "ETH");
      console.log("Platform Fee:", ethers.formatEther(feeAmount), "ETH");
      console.log("Total to Send:", ethers.formatEther(requiredPayment), "ETH");

      // 4. Call createJob with total required payment in 'value'
      const tx = await factory.createJob(
        freelancer,
        ethers.ZeroAddress, // address(0) for Native ETH
        descriptions,
        amounts,
        proofHashes,
        { value: requiredPayment } 
      );

      await tx.wait();
      alert("Success! Escrow Contract Deployed.");
    } catch (error: any) {
      console.error(error);
      // Detailed error logging
      const errorMessage = error.reason || error.message || "Transaction failed!";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-8 neon-glow relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl select-none">ESCROW</div>
      
      <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 text-blue-500">
        <span className="w-2 h-8 bg-blue-500 rounded-full inline-block"></span>
        Create New Job
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2 opacity-70">Freelancer Wallet Address</label>
          <input 
            className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm"
            placeholder="0x..."
            value={freelancer}
            onChange={(e) => setFreelancer(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold opacity-70">Project Milestones</label>
            <button onClick={addMilestone} className="text-xs font-bold text-blue-500 hover:text-blue-600 transition">+ ADD PHASE</button>
          </div>

          {milestones.map((m, index) => (
            <div key={index} className="flex gap-3 group animate-in fade-in slide-in-from-top-2">
              <input 
                placeholder="Description" 
                className="flex-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-4 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                value={m.desc}
                onChange={(e) => {
                  const newM = [...milestones];
                  newM[index].desc = e.target.value;
                  setMilestones(newM);
                }}
              />
              <div className="relative w-32">
                <input 
                  placeholder="0.00" 
                  type="number"
                  className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-4 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                  value={m.amount}
                  onChange={(e) => {
                    const newM = [...milestones];
                    newM[index].amount = e.target.value;
                    setMilestones(newM);
                  }}
                />
                <span className="absolute right-3 top-4 text-[10px] font-bold opacity-30">ETH</span>
              </div>
              {milestones.length > 1 && (
                <button 
                  onClick={() => removeMilestone(index)}
                  className="p-4 text-red-500 opacity-50 hover:opacity-100 transition-opacity"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <button 
          disabled={loading}
          onClick={handleCreateJob}
          className={`w-full py-5 rounded-2xl font-black text-white transition-all shadow-xl shadow-blue-500/20 mt-4 
            ${loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:scale-[1.01] hover:shadow-blue-500/40 active:scale-95'}`}
        >
          {loading ? "WAITING FOR BLOCKCHAIN..." : "DEPLOY TRUST-LANCE ESCROW"}
        </button>
        
        <p className="text-[10px] text-center opacity-40 uppercase tracking-widest mt-4">
          Secured by smart contract &bull; Non-custodial
        </p>
      </div>
    </div>
  );
}