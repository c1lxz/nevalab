import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "NEVA Smart Campus",
      category: "Mobile App / IoT",
      description: "Единое приложение для студентов и преподавателей. Навигация по корпусам, расписание в реальном времени, бронирование аудиторий и бесконтактный пропуск через NFC.",
      stats: ["2000+ пользователей", "App Store / Google Play", "Интеграция с 1С"],
      color: "from-blue-400 to-indigo-500"
    },
    {
      title: "AgroVision AI",
      category: "Machine Learning",
      description: "Система компьютерного зрения для агро-дронов. Определяет болезни растений по снимкам с точностью 94% и составляет карту обработки полей для экономии удобрений.",
      stats: ["Python / PyTorch", "Embedded System", "Грант ФСИ"],
      color: "from-emerald-400 to-teal-500"
    },
    {
      title: "EventSpace Dashboard",
      category: "Web Platform",
      description: "Платформа управления университетскими мероприятиями. Позволяет создавать лендинги событий, регистрировать участников и генерировать билеты с QR-кодами.",
      stats: ["Next.js", "Supabase", "Real-time Analytics"],
      color: "from-violet-400 to-purple-500"
    }
  ];

  return (
    <section className="relative w-full py-24 px-4 md:px-8 lg:px-16" id="projects">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#4B6A8E] mb-6">
            Реализованные проекты
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-300 to-transparent rounded-full"></div>
        </div>

        <div className="space-y-32">
          {projects.map((project, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Visual Side (Abstract Representation instead of Screenshot for template) */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-blue-200/20 blur-3xl rounded-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className={`relative aspect-video rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-gradient-to-br ${project.color} bg-opacity-10 border border-white/50 backdrop-blur-sm group-hover:-translate-y-2 transition-transform duration-500`}>
                   {/* Abstract UI Pattern */}
                   <div className="absolute inset-0 bg-white/30" />
                   <div className="absolute top-6 left-6 right-6 bottom-6 bg-white/40 rounded-xl backdrop-blur-md border border-white/60 flex items-center justify-center">
                      <span className="text-white/80 font-semibold text-2xl tracking-widest uppercase mix-blend-overlay">Project Preview</span>
                   </div>
                   {/* Decorative Circles */}
                   <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-xl" />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="inline-block px-3 py-1 bg-white/40 border border-white/60 rounded-full text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  {project.category}
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-slate-700">
                  {project.title}
                </h3>
                
                <p className="text-lg text-slate-500 font-light leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  {project.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-sm text-[#4B6A8E] font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      {stat}
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors group">
                    <span className="border-b border-transparent group-hover:border-blue-600 transition-colors">Подробнее о кейсе</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;