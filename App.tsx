
import React, { useState, useEffect } from 'react';
import Intro from './components/Intro';
import Dashboard from './components/Dashboard';
import About from './components/About';
import Navbar from './components/Navbar';

enum AppState {
  INTRO,
  DETECTOR,
  ABOUT
}

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.INTRO);

  useEffect(() => {
    const timer = setTimeout(() => {
      setView(AppState.DETECTOR);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (view === AppState.INTRO) {
    return <Intro />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-neutral-900 text-yellow-500">
      <header className="bg-yellow-500 text-black p-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-eye-shield text-xl"></i>
          <h1 className="text-xl font-black tracking-tight">EyeGuardian</h1>
        </div>
        <div className="text-[10px] font-bold border border-black/20 px-2 py-0.5 rounded uppercase">
          V 1.0.4
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        {view === AppState.DETECTOR && <Dashboard />}
        {view === AppState.ABOUT && <About />}
      </main>

      <Navbar activeTab={view} onTabChange={(v) => setView(v as AppState)} />
    </div>
  );
};

export default App;
