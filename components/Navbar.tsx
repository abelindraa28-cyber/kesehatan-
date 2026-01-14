
import React from 'react';

interface NavbarProps {
  activeTab: number;
  onTabChange: (id: number) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-neutral-950 border-t border-neutral-800 flex justify-around p-2 z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.5)]">
      <button 
        onClick={() => onTabChange(1)}
        className={`flex flex-col items-center p-2 transition-all ${activeTab === 1 ? 'text-yellow-500 scale-110' : 'text-neutral-500'}`}
      >
        <i className="fa-solid fa-chart-line text-xl mb-1"></i>
        <span className="text-[10px] font-bold">DETEKSI</span>
      </button>

      <button 
        onClick={() => {
            onTabChange(1);
            // Scroll to history section if already in detection view
            const historyEl = document.getElementById('history-section');
            if (historyEl) historyEl.scrollIntoView({ behavior: 'smooth' });
        }}
        className="flex flex-col items-center p-2 transition-all text-neutral-500 hover:text-yellow-500"
      >
        <div className="bg-yellow-500 text-black w-10 h-10 rounded-full flex items-center justify-center -mt-6 border-4 border-neutral-950 shadow-xl">
           <i className="fa-solid fa-clock-rotate-left text-xl"></i>
        </div>
        <span className="text-[10px] font-bold mt-1 uppercase">RIWAYAT</span>
      </button>

      <button 
        onClick={() => onTabChange(2)}
        className={`flex flex-col items-center p-2 transition-all ${activeTab === 2 ? 'text-yellow-500 scale-110' : 'text-neutral-500'}`}
      >
        <i className="fa-solid fa-circle-info text-xl mb-1"></i>
        <span className="text-[10px] font-bold">ABOUT</span>
      </button>
    </nav>
  );
};

export default Navbar;
