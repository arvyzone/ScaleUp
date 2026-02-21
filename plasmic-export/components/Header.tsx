import React from 'react';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 py-1">
      <div className="max-w-[1200px] mx-auto px-4 flex justify-between items-center">
        <a href="/" className="text-[1.1rem] font-extrabold text-teal-700 no-underline">
          ScaleUp.ai
        </a>
        <nav className="hidden md:flex gap-4 text-[0.8rem] items-center">
          <a href="#about" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">About Us</a>
          <a href="#programs" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">Programs</a>
          <a href="#learning-paths" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">My Learning Path</a>
          <a href="#schools" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">For Schools</a>
          <a href="/programs/sports-performance.html" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">Marketplace</a>
          <a href="/dashboard.html" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">My Dashboard</a>
          <a href="#contact" className="text-slate-800 hover:text-teal-700 no-underline transition-colors">Contact</a>
        </nav>
        <div className="text-[0.8rem]">
          <button className="bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-teal-800 transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};
