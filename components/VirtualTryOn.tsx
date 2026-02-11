import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { X, Camera, RefreshCw } from 'lucide-react';

export const VirtualTryOn = ({ product, onClose }: { product: Product, onClose: () => void }) => {
  const [shade, setShade] = useState('#ff0000');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => { if (videoRef.current) videoRef.current.srcObject = stream; })
      .catch(console.error);
    return () => {
      // Cleanup stream
      if (videoRef.current?.srcObject) {
         (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const shades = ['#ff0000', '#ec4899', '#9f1239', '#fb923c', '#7c2d12'];

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col">
       <div className="absolute top-4 right-4 z-20">
          <button onClick={onClose} className="text-white bg-black/50 p-2 rounded-full"><X size={24} /></button>
       </div>

       <div className="relative flex-1 bg-gray-900 overflow-hidden">
          <video ref={videoRef} autoPlay muted className="w-full h-full object-cover transform -scale-x-100" />
          
          {/* Overlay Filter */}
          {!showCompare && (
             <div 
               className="absolute inset-0 mix-blend-soft-light opacity-50 pointer-events-none transition-colors duration-500"
               style={{ backgroundColor: shade }}
             ></div>
          )}

          <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center">
             <div className="flex gap-4 mb-4">
               {shades.map(s => (
                 <button 
                   key={s} 
                   onClick={() => setShade(s)}
                   className={`w-10 h-10 rounded-full border-2 ${shade === s ? 'border-white scale-110' : 'border-transparent'}`}
                   style={{ backgroundColor: s }}
                 />
               ))}
             </div>
             
             <button 
               onMouseDown={() => setShowCompare(true)} 
               onMouseUp={() => setShowCompare(false)}
               onTouchStart={() => setShowCompare(true)}
               onTouchEnd={() => setShowCompare(false)}
               className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold select-none active:bg-white/40"
             >
               Hold for Before/After
             </button>
          </div>
       </div>
    </div>
  );
};