import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/LoginForm';
import { ShieldCheck, Info, UserCheck } from 'lucide-react';

const Login = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300 px-4 py-12">
      {/* Abstract background glowing circles */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        
        {/* Brand Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3.5 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl text-white shadow-lg shadow-indigo-600/20 mb-4 animate-bounce">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Security Sandbox
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
            JWT Authentication & Role-Based Access Control
          </p>
        </div>

        {/* Glassmorphic Login Form Card */}
        <div className="bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl p-8 backdrop-blur-md">
          <LoginForm />
        </div>

        {/* Cheat Sheet (Mock Credentials) */}
        <div className="bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-850 p-5 rounded-2xl backdrop-blur-sm space-y-3.5">
          <div className="flex items-center text-slate-700 dark:text-slate-300 font-bold text-xs">
            <Info className="w-4 h-4 text-indigo-500 mr-1.5 shrink-0" />
            <span>MOCK USERS FOR TESTING (Experiment 1.3)</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 text-[11px]">
            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950/45 rounded-xl border border-slate-100 dark:border-slate-800">
              <div>
                <span className="font-extrabold text-rose-600 dark:text-rose-455">Admin:</span>
                <span className="ml-1 text-slate-500 font-medium">admin@example.com</span>
              </div>
              <span className="font-mono bg-slate-100 dark:bg-slate-850 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400 font-semibold">admin123</span>
            </div>
            
            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950/45 rounded-xl border border-slate-100 dark:border-slate-800">
              <div>
                <span className="font-extrabold text-amber-600 dark:text-amber-455">Editor:</span>
                <span className="ml-1 text-slate-500 font-medium">editor@example.com</span>
              </div>
              <span className="font-mono bg-slate-100 dark:bg-slate-850 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400 font-semibold">editor123</span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950/45 rounded-xl border border-slate-100 dark:border-slate-800">
              <div>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-455">Viewer:</span>
                <span className="ml-1 text-slate-500 font-medium">viewer@example.com</span>
              </div>
              <span className="font-mono bg-slate-100 dark:bg-slate-850 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400 font-semibold">viewer123</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
