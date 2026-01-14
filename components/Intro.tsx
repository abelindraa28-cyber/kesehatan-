
import React from 'react';

const Intro: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-yellow-500 flex flex-col items-center justify-center z-[100] animate-pulse">
      <div className="bg-black p-8 rounded-full shadow-2xl mb-6">
        <i className="fa-solid fa-eye-low-vision text-yellow-500 text-7xl"></i>
      </div>
      <h1 className="text-4xl font-black text-black tracking-tighter">EYEGUARDIAN</h1>
      <p className="text-black font-medium mt-2">Protecting Your Vision</p>
      <div className="mt-12 flex space-x-2">
        <div className="w-3 h-3 bg-black rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-black rounded-full animate-bounce delay-100"></div>
        <div className="w-3 h-3 bg-black rounded-full animate-bounce delay-200"></div>
      </div>
    </div>
  );
};

export default Intro;
