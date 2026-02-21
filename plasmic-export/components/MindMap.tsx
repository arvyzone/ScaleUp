import React from 'react';

export const MindMap = () => {
  return (
    <section id="learning-paths" className="py-16 bg-slate-50">
      <div className="max-w-[1000px] mx-auto px-4">
        <h2 className="text-center text-3xl font-bold mb-4 text-slate-900">My Learning Path</h2>
        <p className="text-center text-slate-500 mb-12">Visualize your journey to mastery.</p>
        
        <div className="relative flex flex-wrap justify-center items-center gap-8 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-16 md:gap-y-12">
          
          {/* Center Node */}
          <div className="w-[100px] h-[100px] bg-teal-700 text-white rounded-full flex justify-center items-center font-extrabold text-xl z-10 shadow-[0_0_0_8px_rgba(15,118,110,0.1)] hover:scale-110 hover:shadow-[0_0_0_12px_rgba(15,118,110,0.2)] transition-all cursor-default md:col-start-2 md:row-span-2 md:self-center md:justify-self-center">
            You
          </div>

          {/* Tech Node */}
          <div className="group bg-white border border-slate-200 p-5 rounded-2xl w-[220px] text-center relative transition-all hover:-translate-y-1 hover:scale-105 hover:border-teal-700 hover:shadow-lg z-0 md:col-start-1 md:row-start-1 md:text-right">
            <h4 className="text-teal-700 font-bold mb-2 text-lg">Future Tech</h4>
            <ul className="text-sm text-slate-500 list-none opacity-80 group-hover:opacity-100 transition-opacity">
              <li>AI Literacy</li>
              <li>Cyber Safety</li>
              <li>Coding Basics</li>
            </ul>
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 -right-16 w-16 h-[2px] bg-slate-200 group-hover:bg-teal-700 transition-colors origin-left z-[-1]"></div>
          </div>

          {/* Creative Node */}
          <div className="group bg-white border border-slate-200 p-5 rounded-2xl w-[220px] text-center relative transition-all hover:-translate-y-1 hover:scale-105 hover:border-teal-700 hover:shadow-lg z-0 md:col-start-3 md:row-start-1 md:text-left">
            <h4 className="text-teal-700 font-bold mb-2 text-lg">Creative Arts</h4>
            <ul className="text-sm text-slate-500 list-none opacity-80 group-hover:opacity-100 transition-opacity">
              <li>Resin Art</li>
              <li>DIY Projects</li>
              <li>Digital Design</li>
            </ul>
            <div className="hidden md:block absolute top-1/2 -left-16 w-16 h-[2px] bg-slate-200 group-hover:bg-teal-700 transition-colors origin-right z-[-1]"></div>
          </div>

          {/* Wellness Node */}
          <div className="group bg-white border border-slate-200 p-5 rounded-2xl w-[220px] text-center relative transition-all hover:-translate-y-1 hover:scale-105 hover:border-teal-700 hover:shadow-lg z-0 md:col-start-1 md:row-start-2 md:text-right">
            <h4 className="text-teal-700 font-bold mb-2 text-lg">Wellness</h4>
            <ul className="text-sm text-slate-500 list-none opacity-80 group-hover:opacity-100 transition-opacity">
              <li>Astrology</li>
              <li>Mindfulness</li>
              <li>Self-Discovery</li>
            </ul>
            <div className="hidden md:block absolute top-1/2 -right-16 w-16 h-[2px] bg-slate-200 group-hover:bg-teal-700 transition-colors origin-left z-[-1]"></div>
          </div>

          {/* Performance Node */}
          <div className="group bg-white border border-slate-200 p-5 rounded-2xl w-[220px] text-center relative transition-all hover:-translate-y-1 hover:scale-105 hover:border-teal-700 hover:shadow-lg z-0 md:col-start-3 md:row-start-2 md:text-left">
            <h4 className="text-teal-700 font-bold mb-2 text-lg">Performance</h4>
            <ul className="text-sm text-slate-500 list-none opacity-80 group-hover:opacity-100 transition-opacity">
              <li>Sports Skills</li>
              <li>Gear Selection</li>
              <li>Physical Training</li>
            </ul>
            <div className="hidden md:block absolute top-1/2 -left-16 w-16 h-[2px] bg-slate-200 group-hover:bg-teal-700 transition-colors origin-right z-[-1]"></div>
          </div>

        </div>
      </div>
    </section>
  );
};
