import React from 'react';
import { UserProfile, SentimentData } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface DashboardProps {
  user: UserProfile;
  sentimentHistory: SentimentData[];
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, sentimentHistory, onLogout }) => {
  
  const handleDownloadReport = () => {
    // Mock PDF generation trigger
    alert("Generating PDF Report...\n\n(In a real app, this downloads a PDF utilizing 'react-pdf' based on your profile and chat history.)");
  };

  return (
    <div className="animate-fade-in p-6 max-w-6xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
           <h1 className="font-serif text-3xl text-glow-600 mb-1">Hello, {user.name}</h1>
           <p className="text-gray-500 text-sm">Welcome back to your beauty space.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleDownloadReport} className="flex items-center gap-2 px-4 py-2 bg-white border border-glow-200 text-glow-600 rounded-lg hover:bg-glow-50 text-sm font-medium transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Routine Report
          </button>
          <button onClick={onLogout} className="px-4 py-2 bg-glow-600 text-white rounded-lg hover:bg-glow-500 text-sm font-medium transition-colors">
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-glow-100 flex flex-col justify-center">
           <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
                <img src={`https://ui-avatars.com/api/?name=${user.name}&background=E6B8C8&color=fff`} alt="Profile" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Skin Profile</p>
                <p className="font-serif text-lg text-glow-600 capitalize">{user.skinType || 'Not set'}</p>
              </div>
           </div>
           <div className="space-y-3">
             <div>
               <p className="text-xs text-gray-400 mb-1">Top Concerns</p>
               <div className="flex flex-wrap gap-2">
                 {user.concerns?.map(c => (
                   <span key={c} className="text-xs bg-glow-50 text-glow-500 px-2 py-1 rounded-md">{c}</span>
                 ))}
               </div>
             </div>
           </div>
        </div>

        {/* Sentiment Chart */}
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-glow-100">
           <div className="flex justify-between items-center mb-4">
             <h3 className="font-serif text-lg text-glow-600">Mood Tracker</h3>
             <span className="text-xs text-gray-400">Last 7 interactions</span>
           </div>
           <div className="h-48 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={sentimentHistory}>
                 <defs>
                   <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#E6B8C8" stopOpacity={0.8}/>
                     <stop offset="95%" stopColor="#E6B8C8" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                 <XAxis dataKey="timestamp" hide />
                 <YAxis hide domain={[0, 100]} />
                 <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    itemStyle={{ color: '#9B5E73', fontSize: '12px' }}
                 />
                 <Area type="monotone" dataKey="score" stroke="#9B5E73" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
      
      {/* Recent Activity Placeholder */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-glow-100">
        <h3 className="font-serif text-lg text-glow-600 mb-4">Recommended for you</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
           {/* Mock placeholders just to fill space */}
           {[1,2,3,4].map(i => (
             <div key={i} className="h-32 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center text-xs text-gray-400">
                Continue chatting to unlock
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};