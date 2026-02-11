import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Sparkles } from 'lucide-react';
import { chatAPI } from '../services/api';
import { ChatMessage } from '../types';

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: "Hi! I'm GlowAI. Ask me about skincare!", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await chatAPI.sendMessage(userMsg.text);
      const botMsg: ChatMessage = { id: Date.now().toString(), role: 'model', text: res.data.text, timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, { id: 'err', role: 'model', text: "Can't connect to server.", timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 bg-rose-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition z-50"
      >
        <MessageCircle size={28} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-24 right-4 w-[90vw] max-w-sm h-[500px] bg-white rounded-3xl shadow-2xl border border-rose-100 flex flex-col z-50 overflow-hidden animate-fade-in-up">
      <div className="bg-rose-500 p-4 text-white flex justify-between items-center">
         <div className="flex items-center gap-2">
           <Sparkles size={18} />
           <span className="font-bold">GlowAI Chat</span>
         </div>
         <button onClick={() => setIsOpen(false)}><X size={20}/></button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
         {messages.map(m => (
           <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-rose-500 text-white rounded-br-none' : 'bg-white text-gray-700 shadow-sm rounded-bl-none'}`}>
                 {m.text}
              </div>
           </div>
         ))}
         {loading && <div className="text-gray-400 text-xs ml-4">GlowAI is typing...</div>}
         <div ref={endRef} />
      </div>

      <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
         <input 
           className="flex-1 bg-gray-100 rounded-full px-4 text-sm focus:outline-none focus:ring-1 focus:ring-rose-300"
           value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
           placeholder="Ask about acne, routine..."
         />
         <button onClick={send} disabled={loading} className="p-2 bg-rose-500 text-white rounded-full">
           <Send size={18} />
         </button>
      </div>
    </div>
  );
};