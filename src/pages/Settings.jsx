import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings, User, Monitor, Eye, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const { user, updateProfileSettings, theme, setTheme } = useAuth();

  const [displayName, setDisplayName] = useState(user ? user.name : '');
  const [initials, setInitials] = useState(user ? user.avatarInitials : '');
  const [selectedTheme, setSelectedTheme] = useState(theme);

  if (!user) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!displayName.trim()) {
      toast.error("Display Name is required.");
      return;
    }
    if (!initials.trim() || initials.length > 3) {
      toast.error("Avatar Initials must be between 1 and 3 characters.");
      return;
    }

    updateProfileSettings(displayName, initials);
    setTheme(selectedTheme);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-slate-205/60 dark:border-slate-850/60 pb-5">
        <h1 className="text-2xl font-black text-slate-905 dark:text-white flex items-center">
          <Settings className="w-7 h-7 mr-2 text-indigo-650 dark:text-indigo-405" />
          Profile & Sandbox Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Customize display configuration. Values are saved locally under your profile settings context.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Form Settings */}
        <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
            <User className="w-5 h-5 mr-2 text-indigo-500" />
            Personal Details
          </h3>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="block w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-950 dark:text-white placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Avatar Initials
                </label>
                <input
                  type="text"
                  maxLength="3"
                  value={initials}
                  onChange={(e) => setInitials(e.target.value.toUpperCase())}
                  className="block w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-950 dark:text-white placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-455 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Theme preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTheme('light')}
                  className={`flex items-center justify-center p-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    selectedTheme === 'light'
                      ? 'bg-white border-indigo-600 text-indigo-650 shadow-sm ring-2 ring-indigo-650/5'
                      : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50'
                  }`}
                >
                  <Monitor className="w-4 h-4 mr-2" />
                  Light Mode
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTheme('dark')}
                  className={`flex items-center justify-center p-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    selectedTheme === 'dark'
                      ? 'bg-slate-900 border-indigo-500 text-indigo-400 shadow-sm ring-2 ring-indigo-500/5'
                      : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50'
                  }`}
                >
                  <Monitor className="w-4 h-4 mr-2" />
                  Dark Mode
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-650 hover:from-indigo-700 hover:to-purple-750 transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </form>
        </div>

        {/* Read Only Session claims */}
        <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
            <KeyRound className="w-5 h-5 mr-2 text-indigo-505 text-indigo-600" />
            Claim Inspector
          </h3>

          <div className="space-y-3.5 text-xs">
            <div className="p-3 bg-slate-50/50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block mb-1">
                Security Identifier (Sub)
              </span>
              <span className="font-mono text-slate-800 dark:text-slate-250 truncate block">
                {user.id}
              </span>
            </div>
            
            <div className="p-3 bg-slate-50/50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block mb-1">
                E-mail Claim
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-250 block">
                {user.email}
              </span>
            </div>

            <div className="p-3 bg-slate-50/50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block mb-1">
                Role Authority claim
              </span>
              <span className="font-extrabold text-indigo-650 dark:text-indigo-400 block">
                {user.role}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default SettingsPage;
