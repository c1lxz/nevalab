import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-20 pb-10 px-4 text-center">
      {/* Top Nav */}
      <nav className="absolute top-8 w-full max-w-4xl flex flex-wrap justify-center md:justify-between gap-4 md:gap-0 text-sm md:text-base text-slate-500 font-light px-8 md:px-0 opacity-90 z-50">
        <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 cursor-pointer transition-colors">О лаборатории</button>
        <button onClick={() => scrollToSection('directions')} className="hover:text-blue-600 cursor-pointer transition-colors">Направления</button>
        <button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 cursor-pointer transition-colors">Проекты</button>
        <button onClick={() => scrollToSection('contacts')} className="hover:text-blue-600 cursor-pointer transition-colors">Контакты</button>
      </nav>

      <div className="space-y-6 max-w-4xl mx-auto z-10 mt-10">
        <h1 className="text-4xl md:text-6xl font-semibold text-[#5A7C9F] tracking-tight leading-tight">
          Студенческая лаборатория<br />
          <span className="text-[#7D9BB8] font-light mt-2 block">цифровых технологий</span>
        </h1>
        
        <h2 className="text-6xl md:text-8xl font-bold text-[#4B6A8E] mt-4 tracking-wide opacity-90">
          NEVA
        </h2>
      </div>

      {/* Central Orb / Graphic Placeholder */}
      <div className="relative my-12 w-48 h-48 md:w-64 md:h-64">
        <div className="absolute inset-0 rounded-full border border-white/40 shadow-[0_0_60px_rgba(255,255,255,0.6)] backdrop-blur-sm bg-gradient-to-tr from-white/10 to-transparent flex items-center justify-center">
            {/* Abstract circuitry lines */}
            <svg viewBox="0 0 100 100" className="w-3/4 h-3/4 text-white opacity-80 drop-shadow-[0_0_8px_rgba(147,197,253,0.8)]">
                <path d="M50 50 L50 20 M50 50 L80 50 M50 50 L20 80 M50 50 L80 80" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                <circle cx="50" cy="50" r="3" fill="currentColor"/>
                <circle cx="50" cy="20" r="2" fill="currentColor"/>
                <circle cx="80" cy="50" r="2" fill="currentColor"/>
                <circle cx="20" cy="80" r="2" fill="currentColor"/>
            </svg>
        </div>
        {/* Glow halo */}
        <div className="absolute -inset-4 bg-blue-400/20 rounded-full blur-2xl animate-pulse"></div>
      </div>

      <a 
        href="https://t.me/neva_lab" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group relative px-10 py-4 bg-gradient-to-r from-blue-100/80 to-white/90 rounded-full shadow-[0_4px_20px_rgba(59,130,246,0.15)] backdrop-blur-md text-[#4B6A8E] font-medium text-lg tracking-wide hover:shadow-[0_4px_30px_rgba(59,130,246,0.3)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden inline-block"
      >
        <span className="relative z-10">Присоединиться</span>
        <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </a>

      {/* Soft gradient fade at the bottom to transition to screen 2 */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#E6F0FF] to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;