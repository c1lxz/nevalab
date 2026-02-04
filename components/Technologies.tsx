import React from 'react';
import { Code2, Database, BrainCircuit, Globe, Cpu, Smartphone } from 'lucide-react';

const Technologies: React.FC = () => {
  const categories = [
    {
      title: "Artificial Intelligence",
      icon: <BrainCircuit className="w-5 h-5" />,
      skills: ["Python", "PyTorch", "TensorFlow", "OpenCV", "NLP / LLMs"]
    },
    {
      title: "Web Development",
      icon: <Globe className="w-5 h-5" />,
      skills: ["React", "TypeScript", "Node.js", "Next.js", "Tailwind"]
    },
    {
      title: "Mobile & IoT",
      icon: <Smartphone className="w-5 h-5" />,
      skills: ["Flutter", "Swift", "Kotlin", "Arduino", "Raspberry Pi"]
    },
    {
      title: "Backend & Cloud",
      icon: <Database className="w-5 h-5" />,
      skills: ["PostgreSQL", "Docker", "FastAPI", "Yandex Cloud", "Go"]
    }
  ];

  return (
    <section className="relative w-full py-24 px-4 md:px-8 lg:px-16 overflow-hidden">
      {/* Subtle light orb for background depth */}
      <div className="absolute left-[-10%] top-[20%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#4B6A8E]">
            Технологический стек
          </h2>
          <p className="text-lg text-slate-500 font-light max-w-2xl mx-auto">
            Мы не учим «программированию вообще». Мы работаем с инструментами, 
            которые востребованы в индустрии прямо сейчас.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="group relative">
              {/* Glass container */}
              <div className="h-full p-6 rounded-3xl bg-white/30 border border-white/50 backdrop-blur-sm transition-all duration-300 hover:bg-white/50 hover:shadow-[0_8px_30px_rgba(59,130,246,0.1)] hover:-translate-y-1">
                
                <div className="flex items-center gap-3 mb-6 text-[#4B6A8E]">
                  <div className="p-2 bg-blue-50/50 rounded-lg group-hover:bg-blue-100/50 transition-colors">
                    {cat.icon}
                  </div>
                  <h3 className="font-medium tracking-wide text-sm uppercase">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="px-3 py-1.5 text-sm font-light text-slate-600 bg-white/40 rounded-full border border-white/40 shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;