import React from 'react';
import { Users, Zap, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="relative w-full py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-500 text-xs font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              О пространстве
            </div>
            
            <h2 className="text-3xl md:text-5xl font-semibold text-[#4B6A8E] leading-tight">
              Больше, чем просто <br/>
              <span className="text-blue-500">коворкинг</span>
            </h2>
            
            <p className="text-lg text-slate-500 font-light leading-relaxed">
              Лаборатория NEVA — это экосистема, где стирается граница между обучением и работой. Мы объединяем студентов разных направлений для создания реальных цифровых продуктов.
            </p>
            
            <p className="text-slate-500 font-light leading-relaxed">
              Здесь нет преподавателей и студентов в привычном смысле. Есть старшие наставники и junior-разработчики, которые вместе решают сложные задачи.
            </p>
          </div>

          {/* Stats / Visuals */}
          <div className="relative">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 to-white/0 rounded-full blur-3xl transform rotate-12"></div>
            
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                 <div className="p-6 bg-white/40 border border-white/60 backdrop-blur-md rounded-3xl shadow-[0_10px_30px_rgba(59,130,246,0.05)] flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
                    <Users className="w-8 h-8 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-3xl font-bold text-slate-700">200+</span>
                    <span className="text-sm text-slate-500">Резидентов</span>
                 </div>
                 <div className="p-6 bg-blue-500/10 border border-blue-500/10 backdrop-blur-md rounded-3xl shadow-[0_10px_30px_rgba(59,130,246,0.05)] flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
                    <Zap className="w-8 h-8 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-3xl font-bold text-blue-700">50+</span>
                    <span className="text-sm text-blue-600/80">Запущенных проектов</span>
                 </div>
              </div>
              <div className="space-y-4">
                 <div className="p-6 bg-white/60 border border-white/80 backdrop-blur-md rounded-3xl shadow-[0_10px_30px_rgba(59,130,246,0.05)] flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
                    <Award className="w-8 h-8 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-3xl font-bold text-slate-700">5 лет</span>
                    <span className="text-sm text-slate-500">Опыта и экспертизы</span>
                 </div>
                 {/* Decorative abstract card */}
                 <div className="h-24 bg-gradient-to-br from-blue-100 to-white rounded-3xl opacity-50 border border-white dashed"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;