import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white py-8 mt-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">ScaleUp.ai</h3>
            <p className="text-slate-400 text-sm">Empowering the next generation with future-ready skills in AI, safety, creativity, and wellness.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="list-none text-sm space-y-2">
              <li><a href="/" className="text-slate-400 hover:text-white no-underline">Home</a></li>
              <li><a href="#programs" className="text-slate-400 hover:text-white no-underline">Programs</a></li>
              <li><a href="/dashboard.html" className="text-slate-400 hover:text-white no-underline">My Dashboard</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-white no-underline">Contact</a></li>
            </ul>
          </div>
          <div id="contact">
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="list-none text-sm space-y-2">
              <li><a href="mailto:hello@scaleup.ai" className="text-slate-400 hover:text-white no-underline">hello@scaleup.ai</a></li>
              <li className="text-slate-400">Singapore HQ</li>
              <li className="text-slate-400">India Branch</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; 2026 ScaleUp.ai. All rights reserved.</p>
          <p className="mt-2 text-xs">Aligned with digital literacy and safe online learning directions in Singapore and India; not officially endorsed.</p>
        </div>
      </div>
    </footer>
  );
};
