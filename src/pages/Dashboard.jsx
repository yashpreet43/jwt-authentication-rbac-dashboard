import React from 'react';
import { useAuth } from '../context/AuthContext';
import ProfileCard from '../components/ProfileCard';
import SessionInfoCard from '../components/SessionInfoCard';
import TokenViewer from '../components/TokenViewer';
import PermissionTable from '../components/PermissionTable';
import ActivityLog from '../components/ActivityLog';
import { Shield, Sparkles, Key, CheckSquare } from 'lucide-react';
import { ROLE_PERMISSIONS } from '../utils/permissions';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  // Calculate permission count
  const userPerms = ROLE_PERMISSIONS[user.role] || [];
  const totalPermsCount = 6; // Admin max is 6

  return (
    <div className="space-y-6">
      
      {/* Header Panel */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-6 sm:p-8 text-white shadow-lg shadow-indigo-650/10">
        {/* Glow styling */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-12 -translate-y-12"></div>
        <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-indigo-200 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4.5 h-4.5 text-amber-400" />
              <span>Experiment Laboratory Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome Back, {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 font-medium">
              You are currently authenticated as an <span className="underline font-bold decoration-amber-400">{user.role}</span>. Below is your active JWT claim status and RBAC mapping.
            </p>
          </div>
          
          <div className="shrink-0 flex items-center bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-2xl space-x-3 text-sm">
            <Shield className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-[10px] text-indigo-250 font-bold uppercase">Active Identity</div>
              <div className="font-bold text-white leading-none">{user.role} Role</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Stat 1: Role */}
        <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-205/85 dark:border-slate-850/85 p-5 rounded-2xl shadow-md flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">Role Level</div>
            <div className="text-lg font-black text-slate-800 dark:text-white leading-tight">{user.role}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Assigned via database claim</div>
          </div>
        </div>

        {/* Stat 2: Permission Count */}
        <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-205/85 dark:border-slate-850/85 p-5 rounded-2xl shadow-md flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-450 rounded-xl">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">Capabilities Granted</div>
            <div className="text-lg font-black text-slate-800 dark:text-white leading-tight">
              {userPerms.length} / {totalPermsCount}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Evaluated by active RBAC rules</div>
          </div>
        </div>

        {/* Stat 3: Cryptography */}
        <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-205/85 dark:border-slate-850/85 p-5 rounded-2xl shadow-md flex items-center space-x-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-950/30 text-purple-650 dark:text-purple-400 rounded-xl">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">Token Encryption</div>
            <div className="text-lg font-black text-slate-800 dark:text-white leading-tight">HMAC-SHA256</div>
            <div className="text-[10px] text-slate-500 mt-0.5">JWT standard token algorithm</div>
          </div>
        </div>
      </div>

      {/* Profile & Session Status Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProfileCard />
        <SessionInfoCard />
      </div>

      {/* Permission Matrix & Logs Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PermissionTable />
        <ActivityLog />
      </div>

      {/* Token Debugger Section */}
      <div className="w-full">
        <TokenViewer />
      </div>

    </div>
  );
};

export default Dashboard;
