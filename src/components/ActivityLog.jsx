import React from 'react';
import { useAuth } from '../context/AuthContext';
import { History, Trash2, ShieldAlert, LogIn, LogOut, RefreshCw } from 'lucide-react';

const ActivityLog = () => {
  const { activityLogs, clearActivityLogs } = useAuth();

  const getEventIcon = (event) => {
    if (event.includes("Login")) {
      return <LogIn className="w-4 h-4 text-emerald-500" />;
    }
    if (event.includes("Logout")) {
      return <LogOut className="w-4 h-4 text-indigo-500" />;
    }
    if (event.includes("Expired")) {
      return <ShieldAlert className="w-4 h-4 text-rose-500" />;
    }
    return <RefreshCw className="w-4 h-4 text-slate-500" />;
  };

  const getEventBg = (event) => {
    if (event.includes("Login")) return "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30";
    if (event.includes("Logout")) return "bg-indigo-50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/30";
    if (event.includes("Expired")) return "bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30";
    return "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800";
  };

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' ' + date.toLocaleDateString();
    } catch (e) {
      return isoString;
    }
  };

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
          <History className="w-5 h-5 mr-2 text-indigo-650 dark:text-indigo-400" />
          Authentication & Access Logs
        </h3>
        
        {activityLogs.length > 0 && (
          <button
            onClick={clearActivityLogs}
            className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all cursor-pointer border border-transparent hover:border-rose-105 dark:hover:border-rose-900/30"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1" />
            Clear logs
          </button>
        )}
      </div>

      {activityLogs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30">
          <History className="w-10 h-10 mb-2 stroke-[1.5]" />
          <p className="text-sm font-medium">No activity logged yet.</p>
          <p className="text-xs mt-0.5">Your sessions activities will show up here.</p>
        </div>
      ) : (
        <div className="max-h-[300px] overflow-y-auto pr-1 space-y-3 scrollbar-thin">
          {activityLogs.map((log) => (
            <div
              key={log.id}
              className={`flex items-center justify-between p-3.5 border rounded-xl transition-all ${getEventBg(
                log.event
              )}`}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                  {getEventIcon(log.event)}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {log.event}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-2 gap-y-0.5 mt-0.5">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{log.email}</span>
                    <span className="text-slate-400">•</span>
                    <span className="px-1.5 py-0.2 bg-white/60 dark:bg-slate-850/60 rounded text-[10px] uppercase font-bold text-slate-650 dark:text-slate-400">
                      {log.role}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right text-[10px] text-slate-400 dark:text-slate-500 font-mono font-medium">
                {formatTime(log.timestamp)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityLog;
