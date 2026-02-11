import React, { useState } from 'react';
import { skinAPI } from '../services/api';
import { Button } from './Button';
import { Upload, Camera, Loader2 } from 'lucide-react';
import { SkinAnalysisResult } from '../types';

interface Props {
  userId?: string;
  onComplete: (res: SkinAnalysisResult) => void;
}

export const SkinScan: React.FC<Props> = ({ userId, onComplete }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const analyze = async () => {
    if (!image) return;
    setLoading(true);
    try {
      // Sending base64 to backend
      const res = await skinAPI.analyze({ userId, image });
      onComplete(res.data);
    } catch (e) {
      alert("Analysis failed. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full p-6 pt-10 flex flex-col items-center justify-center space-y-6 animate-fade-in">
       <div className="text-center">
         <h2 className="text-2xl font-bold text-gray-800">AI Skin Scanner</h2>
         <p className="text-gray-500">Upload a selfie to analyze your skin</p>
       </div>

       <div className="w-full h-80 bg-white rounded-3xl shadow-lg border-2 border-dashed border-rose-200 flex flex-col items-center justify-center overflow-hidden relative">
         {image ? (
           <img src={image} className="w-full h-full object-cover" alt="Scan" />
         ) : (
           <div className="text-center p-6">
              <div className="bg-rose-50 p-4 rounded-full inline-block mb-4">
                <Camera size={32} className="text-rose-400" />
              </div>
              <p className="text-gray-400 text-sm">Tap below to upload</p>
           </div>
         )}
         
         {loading && (
           <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center flex-col">
              <Loader2 className="animate-spin text-rose-500 mb-2" size={40} />
              <p className="text-rose-600 font-bold animate-pulse">Analyzing skin metrics...</p>
           </div>
         )}
       </div>

       <div className="w-full space-y-3">
          <label className="block w-full">
             <div className="w-full bg-white border border-rose-200 text-rose-500 font-bold py-4 rounded-xl text-center cursor-pointer hover:bg-rose-50 transition">
               <Upload className="inline mr-2" size={18} /> Upload Image
             </div>
             <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </label>
          
          <Button fullWidth onClick={analyze} disabled={!image || loading} className="py-4 text-lg">
            Analyze Now
          </Button>
       </div>
    </div>
  );
};