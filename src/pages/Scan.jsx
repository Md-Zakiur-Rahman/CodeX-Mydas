import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scan as ScanIcon, QrCode, 
  Smartphone, HelpCircle, ArrowLeft,
  Zap, CheckCircle2, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Scan() {
  const navigate = useNavigate();
  const [method, setMethod] = useState('nfc'); // 'nfc' or 'qr'
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (isScanning) {
      const timer = setTimeout(() => {
        setIsScanning(false);
        setShowResult(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isScanning]);

  return (
    <div className="max-w-xl mx-auto h-full flex flex-col pb-24 md:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white border border-[#E5E5E5] rounded-full text-[#111111] hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-[#111111]">Join Bill</h1>
        <HelpCircle className="text-[#9CA3AF]" size={20} />
      </div>

      {/* Main Scanner Area */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-12 relative">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div 
              key="scanner"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative"
            >
              {/* Visual Scanner Frame */}
              <div className="w-64 h-64 border-2 border-dashed border-[#6C8CFF]/30 rounded-[48px] flex items-center justify-center relative bg-white/50 backdrop-blur-sm shadow-inner group">
                <div className="absolute inset-4 border border-[#6C8CFF] rounded-[36px] overflow-hidden">
                  <motion.div 
                    animate={isScanning ? { y: [0, 200, 0] } : {}}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-full h-1 bg-gradient-to-r from-transparent via-[#6C8CFF] to-transparent shadow-[0_0_20px_#6C8CFF]"
                  />
                </div>
                
                {method === 'nfc' ? (
                  <Smartphone className={`text-[#6C8CFF] ${isScanning ? 'animate-pulse' : ''}`} size={64} strokeWidth={1} />
                ) : (
                  <QrCode className={`text-[#6C8CFF] ${isScanning ? 'animate-pulse' : ''}`} size={64} strokeWidth={1} />
                )}

                {/* Corners */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-l-4 border-t-4 border-[#111111] rounded-tl-2xl" />
                <div className="absolute -top-1 -right-1 w-6 h-6 border-r-4 border-t-4 border-[#111111] rounded-tr-2xl" />
                <div className="absolute -bottom-1 -left-1 w-6 h-6 border-l-4 border-b-4 border-[#111111] rounded-bl-2xl" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-r-4 border-b-4 border-[#111111] rounded-br-2xl" />
              </div>

              {!isScanning && (
                <button 
                  onClick={() => setIsScanning(true)}
                  className="mt-12 w-full py-4 bg-[#111111] text-white rounded-[24px] font-bold text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  <Zap size={18} fill="currentColor" />
                  {method === 'nfc' ? 'Start NFC Search' : 'Open Camera'}
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-[40px] border border-[#E5E5E5] w-full text-center space-y-6 shadow-2xl relative"
            >
              <div className="w-20 h-20 bg-[#10B981]/10 rounded-full flex items-center justify-center text-[#10B981] mx-auto">
                <CheckCircle2 size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#111111]">Bill Found!</h3>
                <p className="text-[#6B7280] font-medium mt-2">"Japan Summer Trip 2025" by Alif Reza</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between text-left">
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#9CA3AF]">My Share</div>
                  <div className="text-lg font-bold text-[#111111]">1,200 ALGO</div>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">L</div>
                  <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">H</div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-gray-500 font-bold">+5</div>
                </div>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 py-4 bg-gray-100 text-[#111111] rounded-[22px] font-bold text-sm"
                >
                  Ignore
                </button>
                <button 
                  onClick={() => navigate('/chat?id=1')}
                  className="flex-1 py-4 bg-[#111111] text-white rounded-[22px] font-bold text-sm shadow-lg shadow-black/20"
                >
                  Join & Pay
                </button>
              </div>
              <button 
                onClick={() => setShowResult(false)}
                className="absolute top-4 right-4 p-2 text-[#9CA3AF] hover:text-[#111111] transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Method Select (Custom Pill) */}
      {!showResult && (
        <div className="bg-white p-2 rounded-[28px] border border-[#E5E5E5] flex gap-2 mx-4 shadow-sm">
          <button 
            onClick={() => setMethod('nfc')}
            className={`flex-1 py-4 rounded-[22px] flex items-center justify-center gap-3 font-bold text-sm transition-all ${method === 'nfc' ? 'bg-[#111111] text-white shadow-lg shadow-black/20' : 'text-[#6B7280] hover:bg-gray-50'}`}
          >
            <Smartphone size={18} />
            NFC
          </button>
          <button 
            onClick={() => setMethod('qr')}
            className={`flex-1 py-4 rounded-[22px] flex items-center justify-center gap-3 font-bold text-sm transition-all ${method === 'qr' ? 'bg-[#111111] text-white shadow-lg shadow-black/20' : 'text-[#6B7280] hover:bg-gray-50'}`}
          >
            <QrCode size={18} />
            QR Code
          </button>
        </div>
      )}
    </div>
  );
}
