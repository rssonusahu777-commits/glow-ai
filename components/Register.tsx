import React, { useState } from 'react';
import { authAPI } from '../services/api';
import { Button } from './Button';
import { useNavigate } from 'react-router-dom';

export const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await authAPI.register({ name, email, password });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-8 bg-gradient-to-br from-rose-50 to-rose-100">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-white/50">
        <h1 className="text-3xl font-bold text-rose-500 mb-2">Join GlowAI</h1>
        <p className="text-gray-500 mb-8">Start your skincare journey</p>
        
        {error && <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg mb-4">{error}</div>}
        {success && <div className="bg-green-50 text-green-600 text-sm p-3 rounded-lg mb-4">Account created! Redirecting...</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-rose-200" 
            placeholder="Full Name" 
            value={name} 
            onChange={e => setName(e.target.value)} 
          />
          <input 
            className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-rose-200" 
            placeholder="Email" 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
          />
          <input 
            className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-rose-200" 
            placeholder="Password" 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
          />
          <Button fullWidth disabled={success}>Register</Button>
        </form>
        <div className="mt-4 text-center">
            <button onClick={() => navigate('/login')} className="text-rose-400 text-sm font-medium hover:underline">
                Back to Login
            </button>
        </div>
      </div>
    </div>
  );
};