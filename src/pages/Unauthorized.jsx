import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors duration-300 p-4">
      <div className="bg-white dark:bg-slate-805 border border-slate-200 dark:border-slate-700/80 rounded-2xl max-w-md w-full shadow-2xl p-8 text-center relative overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-rose-500/10 rounded-full blur-xl pointer-events-none"></div>

        <div className="inline-flex p-4 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 rounded-2xl mb-4">
          <ShieldAlert className="w-10 h-10" />
        </div>

        <h2 className="text-2xl font-black text-slate-850 dark:text-white tracking-tight">
          Unauthorized Access
        </h2>
        <p className="text-xs text-rose-500 dark:text-rose-400/80 font-bold uppercase tracking-wider mt-1">
          RBAC Claims Blocked
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
          You do not have the required role privileges to access this endpoint. Your token does not contain the claims necessary for authorization.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 mt-8">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 border border-slate-300 dark:border-slate-650 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-705 transition-colors shadow-md shadow-indigo-600/10 cursor-pointer"
          >
            <Home className="w-4 h-4 mr-2" />
            Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
