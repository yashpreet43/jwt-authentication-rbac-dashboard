import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Mail, KeyRound, Award } from 'lucide-react';

const ProfileCard = () => {
  const { user, token } = useAuth();

  if (!user) return null;

  // Set colors based on role
  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'from-rose-500 to-red-650 text-white bg-rose-500/10 border-rose-500/20';
      case 'Editor':
        return 'from-amber-500 to-orange-600 text-white bg-amber-500/10 border-amber-500/20';
      case 'Viewer':
        return 'from-emerald-500 to-teal-600 text-white bg-emerald-500/10 border-emerald-500/20';
      default:
        return 'from-indigo-500 to-purple-650 text-white bg-indigo-500/10 border-indigo-500/20';
    }
  };

  const roleColorClass = getRoleColor(user.role);

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
      {/* Ambient background accent decoration */}
      <div className={`absolute -right-20 -bottom-20 w-48 h-48 bg-gradient-to-tr ${roleColorClass.split(' ').slice(0,2).join(' ')} opacity-5 dark:opacity-10 rounded-full blur-3xl pointer-events-none`}></div>
      
      <div className="flex flex-col items-center sm:items-start sm:flex-row gap-5">
        {/* Avatar block */}
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-extrabold text-white shadow-lg bg-gradient-to-tr ${roleColorClass.split(' ').slice(0, 2).join(' ')} shrink-0`}>
          {user.avatarInitials}
        </div>

        <div className="flex-1 text-center sm:text-left space-y-3">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {user.name}
              </h2>
              <span className={`inline-flex items-center self-center sm:self-auto px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${roleColorClass.split(' ').slice(0, 2).join(' ')} shadow-md shadow-slate-900/5`}>
                <Shield className="w-3 h-3 mr-1" />
                {user.role}
              </span>
            </div>
            
            <div className="flex items-center justify-center sm:justify-start text-sm text-slate-500 dark:text-slate-400 mt-1">
              <Mail className="w-4 h-4 mr-2" />
              {user.email}
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-700/50 pt-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 dark:bg-slate-900/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="text-slate-400 font-semibold mb-0.5">Token Status</div>
                <div className="flex items-center font-bold text-emerald-500">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block mr-1.5 animate-pulse"></span>
                  Active JWT
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="text-slate-400 font-semibold mb-0.5">Security Level</div>
                <div className="flex items-center font-bold text-indigo-650 dark:text-indigo-400">
                  <Award className="w-4 h-4 mr-1" />
                  RBAC Valid
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
