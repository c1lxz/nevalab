import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative w-full pt-20 pb-10 px-4 border-t border-white/50" id="contacts">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
        
        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-[#4B6A8E]">NEVA</h2>
          <p className="text-sm text-slate-400 mt-2 font-light">
            Студенческая цифровая лаборатория
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-8 text-sm text-slate-500">
          <a href="#about" className="hover:text-blue-500 transition-colors">О нас</a>
          <a href="#directions" className="hover:text-blue-500 transition-colors">Направления</a>
          <a href="#projects" className="hover:text-blue-500 transition-colors">Проекты</a>
          <a href="https://t.me/neva_lab" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">Команда</a>
        </div>

        {/* Contacts */}
        <div className="flex flex-col gap-3 text-sm text-slate-600">
          <a href="mailto:hello@neva-lab.ru" className="flex items-center gap-2 justify-center md:justify-start hover:text-blue-600 transition-colors">
            <Mail className="w-4 h-4 text-blue-400" />
            <span>hello@neva-lab.ru</span>
          </a>
          <a href="https://t.me/neva_lab" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 justify-center md:justify-start hover:text-blue-600 transition-colors">
            <Send className="w-4 h-4 text-blue-400" />
            <span>t.me/neva_lab</span>
          </a>
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span>Главный корпус, ауд. 404</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-blue-50 text-center text-xs text-slate-300 font-light">
        © 2024 NEVA Digital Laboratory. Design concept continued by Frontend Agent.
      </div>
    </footer>
  );
};

export default Footer;