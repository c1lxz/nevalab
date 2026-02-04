import React from 'react';
import { Landmark, Briefcase, Rocket, ArrowRight } from 'lucide-react';

const WhatWeDo: React.FC = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full py-24 px-4 md:px-8 lg:px-16" id="directions">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#4B6A8E] leading-tight">
            Превращаем идеи в работающий код. <span className="text-[#3B82F6]/80">Вместе.</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed">
            Здесь нет учебных заданий «для галочки». Только конкретные задачи с дедлайном, командой и результатом, который увидят все. Выбери, с чего начнёшь свой путь.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative">
          
          <div className="hidden lg:block absolute inset-y-0 left-1/3 w-px bg-gradient-to-b from-transparent via-blue-200/50 to-transparent"></div>
          <div className="hidden lg:block absolute inset-y-0 right-1/3 w-px bg-gradient-to-b from-transparent via-blue-200/50 to-transparent"></div>

          {/* Block 1: College */}
          <div className="group relative p-6 md:p-8 rounded-3xl transition-all duration-500 hover:bg-white/40">
            <div className="flex flex-col h-full">
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50/50 text-blue-500 ring-1 ring-blue-100 shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:scale-110 transition-transform duration-500">
                <Landmark className="w-7 h-7" strokeWidth={1.5} />
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                <h3 className="text-xs font-bold tracking-widest text-blue-400 uppercase">Для колледжа</h3>
                <h4 className="text-2xl font-semibold text-[#334E6F]">
                  Цифровизируем свою alma mater
                </h4>
                <p className="text-slate-600 font-light leading-relaxed">
                  Сделай жизнь в кампусе удобнее — и собери первое портфолио. Разрабатываем сервисы, которые будут использовать твои друзья и преподаватели.
                </p>
                
                <ul className="space-y-3 pt-4">
                  {[
                    "Умное расписание с push-уведомлениями",
                    "Система бронирования переговорок",
                    "Платформа для стартапов внутри вуза",
                    "Чат-боты для абитуриентов"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-500">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-300 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-blue-100/30">
                <p className="text-sm italic text-slate-500 leading-relaxed relative pl-4">
                  <span className="absolute left-0 top-0 text-3xl text-blue-200 leading-none">«</span>
                  Мы с командой за полгода запустили сервис для поиска репетиторов. Теперь им пользуются, а у меня в резюме — первый full-stack проект.
                </p>
                <p className="text-xs text-blue-400 font-medium mt-3 text-right">— Алексей, 3 курс</p>
              </div>
            </div>
          </div>

          {/* Block 2: Commercial */}
          <div className="group relative p-6 md:p-8 rounded-3xl transition-all duration-500 hover:bg-white/40">
            <div className="flex flex-col h-full">
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50/50 text-indigo-500 ring-1 ring-indigo-100 shadow-[0_0_20px_rgba(99,102,241,0.1)] group-hover:scale-110 transition-transform duration-500">
                <Briefcase className="w-7 h-7" strokeWidth={1.5} />
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                <h3 className="text-xs font-bold tracking-widest text-indigo-400 uppercase">Для коммерции</h3>
                <h4 className="text-2xl font-semibold text-[#334E6F]">
                  Решаем бизнес-задачи за деньги
                </h4>
                <p className="text-slate-600 font-light leading-relaxed">
                  Работай с реальными клиентами. Мы — аутсорс-студия внутри вуза. Берем проекты от местного бизнеса: от лендингов до сложных сервисов.
                </p>
                
                <ul className="space-y-3 pt-4">
                  {[
                    "Корпоративные сайты и landing page",
                    "Прототипы мобильных приложений",
                    "Автоматизация процессов (CRM)",
                    "Дашборды для визуализации данных"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-500">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-indigo-100/30">
                <p className="text-sm italic text-slate-500 leading-relaxed relative pl-4">
                  <span className="absolute left-0 top-0 text-3xl text-indigo-200 leading-none">«</span>
                  Столкнулся с настоящими требованиями по безопасности и UX в CRM для кофеен. После этого собеседование в IT прошло на ура.
                </p>
                <p className="text-xs text-indigo-400 font-medium mt-3 text-right">— Анна, 4 курс</p>
              </div>
            </div>
          </div>

          {/* Block 3: Personal */}
          <div className="group relative p-6 md:p-8 rounded-3xl transition-all duration-500 hover:bg-white/40">
            <div className="flex flex-col h-full">
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50/50 text-cyan-500 ring-1 ring-cyan-100 shadow-[0_0_20px_rgba(6,182,212,0.1)] group-hover:scale-110 transition-transform duration-500">
                <Rocket className="w-7 h-7" strokeWidth={1.5} />
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                <h3 className="text-xs font-bold tracking-widest text-cyan-400 uppercase">Свои стартапы</h3>
                <h4 className="text-2xl font-semibold text-[#334E6F]">
                  Запусти свой проект с нуля
                </h4>
                <p className="text-slate-600 font-light leading-relaxed">
                  Лаборатория — твоя стартовая площадка. Поможем валидировать идею, собрать команду и создать MVP на наших ресурсах.
                </p>
                
                <ul className="space-y-3 pt-4">
                  {[
                    "Стартап в EdTech, FinTech или Social",
                    "Pet-проект на современном стеке",
                    "Open-source решения",
                    "Долгосрочный хакатонный проект"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-500">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-300 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-cyan-100/30">
                <p className="text-sm italic text-slate-500 leading-relaxed relative pl-4">
                  <span className="absolute left-0 top-0 text-3xl text-cyan-200 leading-none">«</span>
                  Через 3 месяца выложил MVP в App Store — это лучший учебный опыт в моей жизни.
                </p>
                <p className="text-xs text-cyan-400 font-medium mt-3 text-right">— Мирослав, 2 курс</p>
              </div>
            </div>
          </div>
        </div>

        {/* Universal Call to Action */}
        <div className="mt-24 text-center space-y-8 relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-20 bg-blue-200/20 blur-3xl -z-10 rounded-full"></div>

           <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
             Неважно, с чего ты начнёшь. Важно, что в конце семестра у тебя будет не просто строка в резюме, а живой проект, история и команда.
           </p>
           
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
             <a 
               href="https://t.me/neva_lab" 
               target="_blank" 
               rel="noopener noreferrer"
               className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-[0_10px_20px_rgba(59,130,246,0.2)] hover:shadow-[0_15px_30px_rgba(59,130,246,0.3)] hover:-translate-y-0.5 transition-all duration-300 font-medium tracking-wide inline-block"
             >
               Выбрать проект и присоединиться
             </a>
             
             <button 
               onClick={scrollToProjects}
               className="flex items-center gap-2 text-[#4B6A8E] hover:text-blue-600 transition-colors font-medium group"
             >
               Смотреть все проекты
               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;