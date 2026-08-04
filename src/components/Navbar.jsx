import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Sun, Moon, Menu, ShieldAlert, Settings, User } from 'lucide-react';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout, theme, setTheme } = useAuth();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md transition-colors duration-300">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        
        {/* Left: Mobile Toggle & Brand */}
        <div className="flex items-center space-x-3">
          {user && (
            <button
              onClick={onToggleSidebar}
              className="p-2 -ml-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white lg:hidden rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="p-2 bg-gradient-to-tr from-indigo-650 to-purple-650 rounded-xl text-white shadow-md shadow-indigo-650/15">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-950 dark:text-white tracking-tight hidden sm:inline-block">
                SecureAuth Dashboard
              </span>
              <span className="font-bold text-slate-950 dark:text-white tracking-tight sm:hidden">
                AuthRBAC
              </span>
              <span className="block text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider leading-none">
                Lab Practical 1.3
              </span>
            </div>
          </Link>
        </div>

        {/* Right: Actions & User Menu */}
        {user ? (
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Profile Chip */}
            <div className="flex items-center space-x-2 pl-2 sm:pl-4 border-l border-slate-200 dark:border-slate-850">
              <Link
                to="/settings"
                className="flex items-center space-x-2 text-left group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-550 flex items-center justify-center text-xs font-bold text-white shadow group-hover:scale-105 transition-transform">
                  {user.avatarInitials}
                </div>
                <div className="hidden md:block">
                  <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {user.name}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                    {user.role}
                  </div>
                </div>
              </Link>
              
              <Link
                to="/settings"
                className="p-2 text-slate-400 hover:text-slate-650 dark:hover:text-slate-350 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                title="Profile Settings"
              >
                <Settings className="w-4.5 h-4.5" />
              </Link>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-450 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <span className="text-xs text-slate-450 dark:text-slate-500 font-semibold uppercase tracking-wider">
              Protected Session
            </span>
          </div>
        )}

      </div>
    </header>
  );
};

export default Navbar;
