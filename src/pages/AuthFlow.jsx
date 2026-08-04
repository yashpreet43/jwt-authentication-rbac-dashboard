import React, { useState } from 'react';
import { GitBranch, Shield, Key, Database, ShieldCheck, Lock, LogOut } from 'lucide-react';

const AuthFlow = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "1. Login Credentials",
      icon: <Lock className="w-6 h-6 text-indigo-500" />,
      subtitle: "Client to Server Request",
      summary: "User enters email and password. This payload is transmitted over a secure channel (HTTPS) to the authentication server endpoint.",
      code: "POST /api/auth/login\n{\n  \"email\": \"user@example.com\",\n  \"password\": \"••••••••\"\n}"
    },
    {
      title: "2. JWT Generation",
      icon: <Key className="w-6 h-6 text-amber-500" />,
      subtitle: "Cryptographic Token Signing",
      summary: "Server verifies the credentials, loads roles/claims, and generates a JWT. The token is cryptographically signed with a private secret using HS256/RS256.",
      code: "const token = jwt.sign(\n  { id, name, email, role },\n  SECRET_KEY,\n  { expiresIn: '5m' }\n);"
    },
    {
      title: "3. Local Storage",
      icon: <Database className="w-6 h-6 text-emerald-500" />,
      subtitle: "Client Persistence",
      summary: "The client receives the token and stores it in localStorage (or cookies) depending on 'Remember Me' flags to maintain session persistence across refreshes.",
      code: "localStorage.setItem(\n  'jwt_token',\n  response.token\n);"
    },
    {
      title: "4. Claim Validation",
      icon: <ShieldCheck className="w-6 h-6 text-purple-500" />,
      subtitle: "Auto-Expiry Validation",
      summary: "On app initialization or network dispatch, the client checks if the current epoch time is less than the token's exp timestamp claim. If expired, logout is forced.",
      code: "const isExpired = decoded.exp < Date.now() / 1000;\nif (isExpired) logout();"
    },
    {
      title: "5. Route & Guarding",
      icon: <Shield className="w-6 h-6 text-rose-500" />,
      subtitle: "RBAC Access Control",
      summary: "React Router uses ProtectedRoute and RoleGuard to evaluate role claims before mounting pages, displaying Access Denied Modal if claims are insufficient.",
      code: "<RoleGuard allowedRoles={['Admin']}>\n  <AdminConsole />\n</RoleGuard>"
    },
    {
      title: "6. Logout / Cleanup",
      icon: <LogOut className="w-6 h-6 text-slate-500" />,
      subtitle: "Token Destruction",
      summary: "Logging out deletes the token from storage, cleans up auth states, logs the event in the history log, and redirects the client back to the Login screen.",
      code: "localStorage.removeItem('jwt_token');\nsetToken(null);\nsetUser(null);"
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-slate-205/60 dark:border-slate-850/60 pb-5">
        <h1 className="text-2xl font-black text-slate-905 dark:text-white flex items-center">
          <GitBranch className="w-7 h-7 mr-2 text-indigo-650 dark:text-indigo-400" />
          Authentication Flow & Lifecycle
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Interactive laboratory blueprint mapping client-server token-based security workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Step Timeline Selection */}
        <div className="lg:col-span-1 space-y-3">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                activeStep === idx
                  ? 'bg-white dark:bg-slate-805 border-indigo-650 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/10'
                  : 'bg-white/50 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-850 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-950/50 rounded-xl">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200">
                    {step.title}
                  </h3>
                  <p className="text-[10px] font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-wide">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Step Technical Detail Panel */}
        <div className="lg:col-span-2 bg-white/70 dark:bg-slate-805/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-3 py-1 rounded-full">
                Laboratory Sandbox Context
              </span>
              <span className="text-xs text-slate-400 font-mono">Step {activeStep + 1} of 6</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-extrabold text-slate-850 dark:text-white">
                {steps[activeStep].title} - <span className="text-indigo-605 dark:text-indigo-405">{steps[activeStep].subtitle}</span>
              </h2>
              <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
                {steps[activeStep].summary}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <h4 className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Technical Simulation Example
            </h4>
            <pre className="p-4 bg-slate-950 dark:bg-slate-950/80 border border-slate-900 rounded-xl font-mono text-xs text-emerald-400 overflow-x-auto">
              {steps[activeStep].code}
            </pre>
          </div>
        </div>

      </div>

      {/* Visual Blueprint */}
      <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Abstract Pipeline Blueprint
        </h3>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 px-4 py-8 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-850">
          <div className="flex flex-col items-center text-center max-w-[120px]">
            <div className="w-12 h-12 rounded-xl bg-indigo-650 text-white flex items-center justify-center font-bold shadow-md">1</div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">Login Form</span>
          </div>

          <div className="hidden md:block text-slate-300 font-bold text-lg select-none">&rarr;</div>

          <div className="flex flex-col items-center text-center max-w-[120px]">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-md">2</div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">JWT Sign</span>
          </div>

          <div className="hidden md:block text-slate-300 font-bold text-lg select-none">&rarr;</div>

          <div className="flex flex-col items-center text-center max-w-[120px]">
            <div className="w-12 h-12 rounded-xl bg-emerald-505 bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md">3</div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">Storage</span>
          </div>

          <div className="hidden md:block text-slate-300 font-bold text-lg select-none">&rarr;</div>

          <div className="flex flex-col items-center text-center max-w-[120px]">
            <div className="w-12 h-12 rounded-xl bg-purple-500 text-white flex items-center justify-center font-bold shadow-md">4</div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">Check Exp</span>
          </div>

          <div className="hidden md:block text-slate-300 font-bold text-lg select-none">&rarr;</div>

          <div className="flex flex-col items-center text-center max-w-[120px]">
            <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shadow-md">5</div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">Route Guard</span>
          </div>

          <div className="hidden md:block text-slate-300 font-bold text-lg select-none">&rarr;</div>

          <div className="flex flex-col items-center text-center max-w-[120px]">
            <div className="w-12 h-12 rounded-xl bg-slate-500 text-white flex items-center justify-center font-bold shadow-md">6</div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">Destroy</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AuthFlow;
