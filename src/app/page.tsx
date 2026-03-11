"use client"
import { useState } from 'react';
import Navbar from '@/src/components/Navbar';
import CreateJobForm from '@/src/components/CreateJobForm';
import FreelancerDashboard from '@/src/components/FreelancerDashboard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'client' | 'freelancer'>('client');

  return (
    <main className="min-h-screen relative overflow-hidden pb-20">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
      
      <Navbar />

      <div className="container mx-auto px-6 mt-16">
        {/* Tab Switcher */}
        <div className="flex justify-center mb-16">
          <div className="bg-black/5 dark:bg-white/5 p-1.5 rounded-2xl border border-black/10 dark:border-white/10 flex gap-2">
            <button 
              onClick={() => setActiveTab('client')}
              className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'client' ? 'bg-blue-600 text-white shadow-lg' : 'opacity-50 hover:opacity-100'}`}
            >
              I am a Client
            </button>
            <button 
              onClick={() => setActiveTab('freelancer')}
              className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'freelancer' ? 'bg-blue-600 text-white shadow-lg' : 'opacity-50 hover:opacity-100'}`}
            >
              I am a Freelancer
            </button>
          </div>
        </div>

        {/* Dynamic Content Rendering */}
        <div className="max-w-5xl mx-auto">
          {activeTab === 'client' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <CreateJobForm />
              </div>
              <div className="lg:col-span-5 space-y-6">
                <div className="glass-card p-8">
                  <h3 className="text-xl font-bold mb-4 text-blue-500">Secure Deposits</h3>
                  <p className="text-sm opacity-60 leading-relaxed">
                    When you create a job, your funds are locked in a 100% decentralized escrow contract. 
                    Release only when you're satisfied with the work.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <FreelancerDashboard />
          )}
        </div>
      </div>
    </main>
  );
}