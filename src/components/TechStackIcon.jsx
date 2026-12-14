import React from 'react';

const TechStackIcon = ({ TechStackIcon, Language }) => {
  return (
    <div className="group p-5 sm:p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-800/70 border border-white/10 hover:border-sky-400/35 transition-all duration-300 ease-in-out flex flex-col items-center justify-center gap-3 hover:scale-105 cursor-pointer shadow-lg hover:shadow-sky-500/10">
      <div className="relative">
        <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full opacity-0 group-hover:opacity-45 blur transition duration-300"></div>
        <img 
          src={TechStackIcon} 
          alt={`${Language} icon`} 
          className="relative h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 transform transition-transform duration-300"
        />
      </div>
      <span className="text-slate-300 font-semibold text-xs sm:text-sm md:text-base tracking-wide group-hover:text-white transition-colors duration-300 text-center">
        {Language}
      </span>
    </div>
  );
};

export default TechStackIcon; 