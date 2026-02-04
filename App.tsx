import React from 'react';
import Background from './components/Background';
import Hero from './components/Hero';
import About from './components/About';
import WhatWeDo from './components/WhatWeDo';
import Technologies from './components/Technologies';
import Projects from './components/Projects';
import JoinSteps from './components/JoinSteps';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#E6F0FF] text-slate-700 selection:bg-blue-200">
      {/* Shared Ambient Background to ensure seamlessness */}
      <Background />
      
      <main className="relative z-10">
        {/* Screen 1: Intro */}
        <Hero />
        
        {/* New Screen: About Lab context */}
        <About />
        
        {/* Screen 2: Directions */}
        <WhatWeDo />

        {/* Screen 3: Stack */}
        <Technologies />

        {/* Screen 4: Portfolio */}
        <Projects />

        {/* Screen 5: Timeline */}
        <JoinSteps />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default App;