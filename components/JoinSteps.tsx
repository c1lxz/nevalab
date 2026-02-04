import React from 'react';

const JoinSteps: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Заполни заявку",
      desc: "Короткая анкета о твоих навыках и интересах. Не бойся, если опыта мало — главное мотивация."
    },
    {
      num: "02",
      title: "Пройди интервью",
      desc: "Неформальная беседа с тимлидом направления. Обсудим, какой проект тебе подойдет лучше всего."
    },
    {
      num: "03",
      title: "Onboarding",
      desc: "Получаешь доступы к Git, task-tracker и базе знаний. Знакомишься с командой и ментором."
    },
    {
      num: "04",
      title: "Первый коммит",
      desc: "Берешь первую задачу, пишешь код, проходишь Code Review и видишь результат своей работы в продакшене."
    }
  ];

  return (
    <section className="relative w-full py-24 px-4 md:px-8 lg:px-16 overflow-hidden">
      {/* Background Gradient Line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-semibold text-[#4B6A8E] text-center mb-20">
          Твой путь в лаборатории
        </h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-200 via-blue-300 to-transparent md:-translate-x-1/2" />

          <div className="space-y-16">
            {steps.map((step, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 text-left md:text-right group">
                  <div className={`transition-all duration-500 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-xl font-bold text-[#334E6F] mb-2 group-hover:text-blue-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-0 md:left-1/2 w-8 h-8 rounded-full bg-[#E6F0FF] border border-blue-200 flex items-center justify-center md:-translate-x-1/2 z-10 shadow-[0_0_15px_rgba(255,255,255,0.8)]">
                  <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-pulse" />
                </div>
                <div className="absolute left-10 md:left-1/2 top-1 md:top-auto text-4xl font-bold text-blue-100/50 select-none md:-translate-x-1/2 md:-translate-y-1/2 -z-10">
                  {step.num}
                </div>

                {/* Empty Side for layout balance */}
                <div className="hidden md:block w-1/2" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
            <a 
                href="https://t.me/neva_lab" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-12 py-5 bg-white text-blue-600 border border-blue-100 rounded-full shadow-[0_4px_20px_rgba(59,130,246,0.1)] hover:shadow-[0_8px_30px_rgba(59,130,246,0.2)] hover:-translate-y-1 transition-all duration-300 font-medium text-lg inline-block"
            >
                Подать заявку сейчас
            </a>
        </div>
      </div>
    </section>
  );
};

export default JoinSteps;