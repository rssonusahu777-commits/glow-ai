import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { User, SkinAnalysisResult } from '../types';
import { Activity, Trophy, LogOut } from 'lucide-react';

interface DashboardProps {
  user: User;
  lastAnalysis: SkinAnalysisResult | null;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, lastAnalysis, onLogout }) => {
  // Mock chart data if no history, typically user.history from backend
  const data = [
    { name: 'W1', score: 60 },
    { name: 'W2', score: 75 },
    { name: 'Today', score: lastAnalysis?.overallScore || 0 },
  ];

  return (
    <div className="space-y-6 p-6 pt-10 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Hi, {user.name} 👋</h2>
          <p className="text-gray-500">Ready to glow today?</p>
        </div>
        <button onClick={onLogout} className="bg-white p-2 rounded-full shadow-sm text-gray-400 hover:text-rose-500">
          <LogOut size={20} />
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-gradient-to-r from-rose-500 to-rose-400 rounded-3xl p-6 text-white shadow-xl shadow-rose-200 relative overflow-hidden">
         <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
         
         <div className="relative z-10 flex justify-between items-start">
           <div>
             <div className="text-xs text-rose-100 uppercase tracking-wide opacity-80 mb-1">Skin Score</div>
             <div className="text-4xl font-bold">{lastAnalysis ? lastAnalysis.overallScore : '--'}</div>
           </div>
           <Trophy className="text-yellow-300" size={32} />
         </div>
         
         <div className="mt-6 flex gap-4 relative z-10">
           <div className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-sm">
             Type: {lastAnalysis ? lastAnalysis.skinType : 'Unknown'}
           </div>
         </div>
      </div>

      {/* Progress */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-rose-50">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
           <Activity size={18} className="text-rose-500" /> Analysis History
        </h3>
        <div className="h-32">
          {lastAnalysis ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="score" stroke="#f43f5e" strokeWidth={3} fill="url(#grad)" />
                <Tooltip cursor={false} contentStyle={{borderRadius: '12px', border: 'none'}} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 text-sm">
              No analysis data yet. Go to Scan!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};