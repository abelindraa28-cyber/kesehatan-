
import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

interface HistoryItem {
  id: string;
  time: string;
  value: number;
  status: string;
  color: string;
}

const Dashboard: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [luminance, setLuminance] = useState(0);
  const [exposure, setExposure] = useState(1.0);
  const [calibrationOffset, setCalibrationOffset] = useState(0);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [chartData, setChartData] = useState<{ t: number, lv: number }[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Initialize Camera with focus on clarity
  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'user',
                width: { ideal: 1920 }, // High quality
                height: { ideal: 1080 },
                frameRate: { ideal: 30 }
            } 
        });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Camera access denied", err);
      }
    };
    initCamera();
    return () => {
      streamRef.current?.getTracks().forEach(track => track.stop());
    };
  }, []);

  // Simulation and Data Tracking
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const rawVal = Math.random() * 0.05;
      let adjustedVal = (rawVal * exposure) - calibrationOffset;
      adjustedVal = Math.max(0, adjustedVal);
      
      setLuminance(adjustedVal);
      setChartData(prev => {
        const newData = [...prev, { t: prev.length * 0.1, lv: adjustedVal }];
        if (newData.length > 30) return newData.slice(1);
        return newData;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isPaused, exposure, calibrationOffset]);

  const handleCalibrate = () => {
    setIsCalibrating(true);
    setTimeout(() => {
      const currentRaw = luminance + calibrationOffset;
      setCalibrationOffset(currentRaw * 0.8);
      setIsCalibrating(false);
    }, 1500);
  };

  const resetCalibration = () => {
    setCalibrationOffset(0);
  };

  const getStatus = (lv: number) => {
    if (lv > 0.045) return { label: 'Bahaya!', color: 'text-red-500' };
    if (lv > 0.025) return { label: 'Waspada', color: 'text-yellow-400' };
    return { label: 'Aman', color: 'text-green-500' };
  };

  const status = getStatus(luminance);

  const togglePause = () => {
    if (!isPaused) {
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        time: new Date().toLocaleTimeString(),
        value: luminance,
        status: status.label,
        color: status.color
      };
      setHistory(prev => [newItem, ...prev]);
    }
    setIsPaused(!isPaused);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    if (confirm("Hapus semua riwayat analisis?")) {
      setHistory([]);
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Sensor Controls */}
      <div className="flex justify-between items-center bg-neutral-800/50 p-3 rounded-xl border border-neutral-700">
        <div className="flex gap-4">
          <button 
            onClick={togglePause}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all active:scale-95 shadow-lg ${isPaused ? 'bg-green-500 text-black' : 'bg-yellow-500 text-black'}`}
          >
            <i className={`fa-solid ${isPaused ? 'fa-play' : 'fa-pause'} text-xl`}></i>
          </button>
          <button 
            onClick={clearHistory}
            className="w-12 h-12 rounded-full bg-neutral-700 text-red-400 flex items-center justify-center hover:bg-neutral-600 transition-colors shadow-lg"
          >
            <i className="fa-solid fa-trash-can text-xl"></i>
          </button>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-neutral-400 uppercase tracking-widest">Sensor Lensa</span>
          <p className={`font-bold ${isPaused ? 'text-neutral-500' : 'text-green-400'}`}>
            {isPaused ? 'BERHENTI' : 'DETEKSI BERJALAN'}
          </p>
        </div>
      </div>

      {/* Real-time Calibration & Exposure Tool */}
      <div className="bg-neutral-800/30 p-4 rounded-xl border border-neutral-700 space-y-4">
        <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-yellow-500 uppercase flex items-center gap-2">
                <i className="fa-solid fa-compass-drafting"></i> Kalibrasi Deteksi
            </label>
            <button 
              onClick={handleCalibrate}
              disabled={isCalibrating || isPaused}
              className={`text-[10px] px-3 py-1 rounded font-bold uppercase transition-all ${isCalibrating ? 'bg-neutral-700 text-neutral-500' : 'bg-yellow-500 text-black active:scale-95'}`}
            >
              {isCalibrating ? 'Calibrating...' : 'Set Baseline'}
            </button>
        </div>

        <div className="space-y-2">
            <div className="flex justify-between text-[10px] text-neutral-400 uppercase">
                <span>Sensitivitas Cahaya</span>
                <span>{(exposure * 100).toFixed(0)}%</span>
            </div>
            <input 
                type="range" 
                min="0.5" 
                max="2.0" 
                step="0.1" 
                value={exposure}
                onChange={(e) => setExposure(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
        </div>
      </div>

      {/* Main Analysis Display */}
      <div className="flex flex-col items-center">
        <span className="text-sm text-neutral-400">Radiasi Luminance</span>
        <div className="flex items-baseline gap-2">
            <span className={`text-5xl font-mono transition-colors ${isPaused ? 'text-neutral-600' : 'text-white'}`}>
              {luminance.toFixed(3).replace('.', ',')}
            </span>
            <span className={`text-xl font-bold ${isPaused ? 'text-neutral-600' : status.color}`}>
              {status.label}
            </span>
        </div>
      </div>

      {/* Camera Preview - Clear and Sharp */}
      <div className="relative group">
        <div className="aspect-video bg-black rounded-lg overflow-hidden border-2 border-yellow-500 flex items-center justify-center relative shadow-2xl">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            style={{ 
                filter: isPaused ? 'grayscale(1) blur(4px)' : `brightness(${exposure}) contrast(1.1)`,
                transform: 'scaleX(-1)' // Mirror for user convenience
            }}
            className="w-full h-full object-cover transition-all duration-300"
          />
          
          {/* Viewfinder Overlays */}
          {!isPaused && (
            <div className="absolute inset-0 pointer-events-none">
                {/* Targeting Crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 border-2 border-yellow-500/40 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-[1px] bg-yellow-500"></div>
                    <div className="w-[1px] h-4 bg-yellow-500"></div>
                </div>
                {/* Scanning Line Animation */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50 animate-[scan_3s_linear_infinite]"></div>
            </div>
          )}

          {isCalibrating && (
             <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-30">
                <div className="text-center">
                    <i className="fa-solid fa-arrows-rotate animate-spin text-3xl text-yellow-500 mb-2"></i>
                    <p className="text-xs font-black text-white uppercase tracking-tighter">Mengkalibrasi Sensor...</p>
                </div>
             </div>
          )}
          
          {isPaused && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
               <div className="bg-yellow-500 text-black px-6 py-2 rounded-full text-sm font-black shadow-2xl scale-110 mb-2">
                SNAPSHOT TERSEDIA
               </div>
               <span className="text-[10px] text-white font-bold bg-black/60 px-2 py-1 rounded">HASIL PEMBACAAN TERAKHIR DISIMPAN</span>
            </div>
          )}
          
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 px-3 py-1 rounded-full border border-yellow-500/30">
             <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-neutral-600' : 'bg-red-600 animate-pulse'}`}></div>
             <span className="text-[10px] font-black text-white tracking-widest">LIVE DETECT</span>
          </div>
        </div>
      </div>

      {/* Real-time Chart */}
      <div className="bg-neutral-800 p-2 rounded-lg border border-neutral-700 h-32 shadow-inner relative overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis dataKey="t" hide />
            <YAxis hide domain={[0, 0.08]} />
            <Line 
              type="monotone" 
              dataKey="lv" 
              stroke={isPaused ? "#444" : "#eab308"} 
              strokeWidth={3} 
              dot={false} 
              isAnimationActive={false} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Riwayat / History Section */}
      <div id="history-section" className="space-y-4 pt-4 border-t border-neutral-800">
        <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-yellow-500 flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left"></i> RIWAYAT ANALISIS
            </h3>
            {history.length > 0 && (
                <span className="text-[10px] bg-neutral-800 px-2 py-0.5 rounded text-neutral-400 font-bold">
                    {history.length} ITEMS
                </span>
            )}
        </div>
        
        {history.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-neutral-800 rounded-xl text-neutral-600 text-xs italic">
            Belum ada riwayat manual.<br/>Tekan tombol jeda (Pause) untuk mengambil snapshot.
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {history.map(item => (
              <div key={item.id} className="bg-neutral-800 p-4 rounded-lg flex justify-between items-center border-l-4 border-yellow-500 group animate-fadeIn shadow-lg">
                <div className="flex gap-4 items-center">
                   <div className="bg-black/50 p-2 rounded text-center min-w-[60px] border border-neutral-700">
                      <div className="text-white font-mono font-bold text-lg">{item.value.toFixed(3)}</div>
                      <div className="text-[8px] text-neutral-500 uppercase font-black">Luminance</div>
                   </div>
                   <div>
                      <div className={`text-xs font-black ${item.color} uppercase tracking-tighter`}>{item.status}</div>
                      <div className="text-[10px] text-neutral-500 font-mono">{item.time}</div>
                   </div>
                </div>
                <button 
                  onClick={() => deleteHistoryItem(item.id)}
                  className="text-neutral-600 hover:text-red-500 p-3 transition-colors hover:bg-neutral-700 rounded-full"
                >
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          from { top: 0; }
          to { top: 100%; }
        }
      `}} />
    </div>
  );
};

export default Dashboard;
