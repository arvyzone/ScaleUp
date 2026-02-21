import React from 'react';

export const Hero = ({ title, subtitle }: { title?: string, subtitle?: string }) => {
  return (
    <section className="relative overflow-hidden py-24 text-center text-white bg-[radial-gradient(circle_at_center,#1e293b_0%,#0f172a_100%)]">
      {/* Background Pattern */}
      <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none opacity-20"
           style={{
             background: 'repeating-linear-gradient(transparent 0, transparent 20px, rgba(14, 165, 233, 0.05) 20px, rgba(14, 165, 233, 0.05) 21px)',
             transform: 'rotate(45deg)'
           }}
      />
      
      <div className="relative z-10 max-w-[1200px] mx-auto px-4">
        <h1 className="text-[3.5rem] font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-400 drop-shadow-[0_0_30px_rgba(56,189,248,0.3)]">
          {title || "Positive AI, Learn Safe Skills, Build Real-World Confidence, Excel Ahead."}
        </h1>
        <p className="text-slate-300 text-xl max-w-3xl mx-auto mb-10">
          {subtitle || "ScaleUp.ai is a global platform helping kids 10+, parents & professionals lean AI, Cybersecurity, Creative DIY and much more. Schedule sessions through our Astrology medium and browse our online Marketplace for the latest sports equipment's and to learn new skills."}
        </p>
        <div className="flex gap-4 justify-center mb-8">
          <a href="#programs" className="inline-block px-6 py-3 rounded-lg font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-colors no-underline">
            Explore Learning Quadrants
          </a>
          <a href="mailto:hello@scaleup.ai" className="inline-block px-6 py-3 rounded-lg font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors no-underline">
            Talk to Our Team
          </a>
        </div>
        <p className="text-sm text-slate-400 opacity-80">
          Designed in line with Singapore MOE digital literacy goals and India’s online learning & safety guidelines.
        </p>
      </div>
    </section>
  );
};
