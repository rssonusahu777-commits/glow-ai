import React, { useState } from 'react';
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { SkinScan } from './components/SkinScan';
import { Recommendations } from './components/Recommendations';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { ChatBot } from './components/ChatBot';
import { User, SkinAnalysisResult } from './types';
import { Home, Scan, Sparkles } from 'lucide-react';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [lastAnalysis, setLastAnalysis] = useState<SkinAnalysisResult | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (userData: User) => {
    setUser(userData);
    navigate('/');
  };

  const handleLogout = () => {
    setUser(null);
    setLastAnalysis(null);
    navigate('/login');
  };

  const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    if (!user) return <Navigate to="/login" />;
    return children;
  };

  // Helper for navigation bar active state
  const isActive = (path: string) => location.pathname === path;

  // Render Navigation Bar only when logged in
  const Nav = () => (
    <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-rose-100 px-6 pb-safe shadow-2xl z-30 rounded-t-3xl">
      <div className="flex justify-between items-center py-4 max-w-md mx-auto">
        <button onClick={() => navigate('/')} className={`flex flex-col items-center w-16 ${isActive('/') ? 'text-rose-500' : 'text-gray-400'}`}>
          <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-1">Home</span>
        </button>
        <button onClick={() => navigate('/scan')} className={`flex flex-col items-center w-16 relative ${isActive('/scan') ? 'text-rose-500' : 'text-gray-400'}`}>
          <div className={`absolute -top-10 p-4 rounded-full shadow-xl transition-transform hover:scale-105 ${isActive('/scan') ? 'bg-rose-500 text-white shadow-rose-200' : 'bg-white text-rose-500 border border-rose-100'}`}>
            <Scan size={28} />
          </div>
          <span className="text-[10px] font-bold mt-8">Scan</span>
        </button>
        <button onClick={() => navigate('/recommend')} className={`flex flex-col items-center w-16 ${isActive('/recommend') ? 'text-rose-500' : 'text-gray-400'}`}>
          <Sparkles size={24} strokeWidth={isActive('/recommend') ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-1">Glow Up</span>
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-100">
      
      <main className="h-full overflow-y-auto hide-scrollbar pb-24">
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={
            <ProtectedRoute>
               <Dashboard user={user!} lastAnalysis={lastAnalysis} onLogout={handleLogout} />
            </ProtectedRoute>
          } />
          
          <Route path="/scan" element={
            <ProtectedRoute>
              <SkinScan userId={user?.id} onComplete={(res) => { setLastAnalysis(res); navigate('/recommend'); }} />
            </ProtectedRoute>
          } />

          <Route path="/recommend" element={
             <ProtectedRoute>
               <Recommendations analysis={lastAnalysis} />
             </ProtectedRoute>
          } />
        </Routes>
      </main>

      {user && <ChatBot />}
      {user && <Nav />}
    </div>
  );
}

export default App;