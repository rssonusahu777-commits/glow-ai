import React, { useState, useEffect } from 'react';
import { skinAPI } from '../services/api';
import { SkinAnalysisResult, Product } from '../types';
import { Button } from './Button';
import { VirtualTryOn } from './VirtualTryOn';
import { ShoppingBag, Star, Info } from 'lucide-react';

interface Props {
  analysis: SkinAnalysisResult | null;
}

export const Recommendations: React.FC<Props> = ({ analysis }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [budget, setBudget] = useState(40);
  const [loading, setLoading] = useState(false);
  const [tryOnProduct, setTryOnProduct] = useState<Product | null>(null);

  const fetchRecs = async () => {
    if (!analysis) return;
    setLoading(true);
    try {
      const res = await skinAPI.recommend({ 
        skinType: analysis.skinType, 
        budget: budget 
      });
      setProducts(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (analysis) fetchRecs();
  }, [analysis]); // Fetch initially on mount if analysis exists

  if (!analysis) return <div className="p-10 text-center text-gray-500">Please scan your skin first.</div>;

  return (
    <div className="p-6 pt-10 pb-24 animate-fade-in relative">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Routine</h2>
      <div className="bg-rose-50 p-4 rounded-xl mb-6 flex items-start gap-3">
         <Info className="text-rose-500 shrink-0 mt-1" size={20} />
         <p className="text-sm text-gray-700">{analysis.summary}</p>
      </div>

      <div className="mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
         <label className="text-sm font-bold text-gray-500 uppercase flex justify-between mb-2">
            <span>Budget Preference</span>
            <span className="text-rose-500">${budget}+</span>
         </label>
         <input 
           type="range" min="10" max="100" step="10" 
           value={budget} onChange={(e) => setBudget(Number(e.target.value))}
           className="w-full accent-rose-500"
         />
         <Button onClick={fetchRecs} variant="outline" fullWidth className="mt-3 py-2 text-sm">
           Update Recommendations
         </Button>
      </div>

      <div className="grid gap-4">
        {loading ? (
           <p className="text-center text-gray-400 py-10">Curating products...</p>
        ) : products.map(p => (
           <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
              <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <img src={p.imageUrl} className="w-full h-full object-cover" alt={p.name} />
              </div>
              <div className="flex-1">
                 <div className="flex justify-between items-start">
                    <div>
                       <h3 className="font-bold text-gray-800">{p.name}</h3>
                       <p className="text-xs text-gray-400">{p.brand}</p>
                    </div>
                    <span className="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-1 rounded-full">
                       {p.matchScore}% Match
                    </span>
                 </div>
                 <p className="text-sm font-bold text-rose-500 mt-2">${p.price}</p>
                 <button 
                    onClick={() => setTryOnProduct(p)}
                    className="text-xs font-bold text-rose-500 border border-rose-200 px-3 py-1.5 rounded-full mt-2 hover:bg-rose-50"
                 >
                    Try Virtually
                 </button>
              </div>
           </div>
        ))}
      </div>

      {tryOnProduct && (
        <VirtualTryOn product={tryOnProduct} onClose={() => setTryOnProduct(null)} />
      )}
    </div>
  );
};