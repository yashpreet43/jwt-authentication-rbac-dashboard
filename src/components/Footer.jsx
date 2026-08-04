import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-6 mt-auto border-t border-slate-200/80 dark:border-slate-850/80 bg-white/40 dark:bg-slate-900/40 text-center text-xs text-slate-400 dark:text-slate-500 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 space-y-1">
        <p className="font-semibold text-slate-500 dark:text-slate-450">
          JWT Authentication & Role-Based Access Control (RBAC) Dashboard
        </p>
        <p>
          University Laboratory Practical Assignment &bull; Experiment 1.3
        </p>
        <p className="text-[10px] text-slate-400/80 mt-1">
          Designed with React, Vite, Tailwind CSS, & Context API. Fully simulated frontend security claims.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
