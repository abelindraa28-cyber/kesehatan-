
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="p-6 space-y-8 animate-fadeIn">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold border-l-4 border-yellow-500 pl-4">About Aplikasi</h2>
        <p className="text-neutral-300 leading-relaxed text-justify">
          Aplikasi ini dirancang untuk membantu pengguna menjaga dan meningkatkan kesehatan mata melalui berbagai fitur edukatif dan interaktif. 
          Dengan menggunakan aplikasi ini, pengguna dapat memonitor kebiasaan penggunaan mata, mendapatkan panduan latihan mata, 
          serta informasi penting terkait kesehatan mata agar dapat mencegah gangguan penglihatan di masa depan.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-yellow-500">Tujuan Aplikasi:</h3>
        <ul className="list-disc list-inside text-neutral-300 space-y-2">
          <li>Memberikan edukasi tentang pentingnya menjaga kesehatan mata.</li>
          <li>Membantu pengguna melakukan latihan mata secara rutin.</li>
          <li>Menyediakan pengingat agar pengguna beristirahat dari layar digital sesuai anjuran kesehatan mata.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-yellow-500">Dikembangkan oleh:</h3>
        <div className="grid grid-cols-1 gap-2 bg-neutral-800/50 p-4 rounded-xl border border-yellow-500/20">
          <p className="text-neutral-200"><span className="font-mono text-yellow-500">2415386</span> – Abel Indra Kusumah</p>
          <p className="text-neutral-200"><span className="font-mono text-yellow-500">2406499</span> – Antonius Krisdianto</p>
          <p className="text-neutral-200"><span className="font-mono text-yellow-500">2407119</span> – Muhammad Al-Fatih</p>
          <p className="text-neutral-200"><span className="font-mono text-yellow-500">2404251</span> – Muhammad Ilham Nurhakim</p>
          <p className="text-neutral-200"><span className="font-mono text-yellow-500">2406093</span> – Sopaheluwakan Andrian Immanuel</p>
        </div>
      </section>

      <section className="pb-8">
        <h3 className="text-xl font-bold text-yellow-500">Dibimbing oleh:</h3>
        <p className="text-neutral-300 italic mt-2">Dosen Pengampu Mata Kuliah Mekanika: Dr. Selly Feranie, M.Si.</p>
      </section>
      
      <div className="text-center opacity-30 text-xs">
        &copy; 2024 EyeGuardian Team - Mekanika Course
      </div>
    </div>
  );
};

export default About;
