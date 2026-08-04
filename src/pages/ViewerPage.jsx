import React from 'react';
import RoleGuard from '../components/RoleGuard';
import { Eye, Download, BarChart3, Database, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const ViewerPage = () => {
  const handleExport = () => {
    toast.success("Preparing laboratory analytics payload...");
    setTimeout(() => {
      toast.success("Security Report exported successfully (PDF/CSV mock generated)!");
    }, 800);
  };

  const chartData = [
    { label: 'Mon', value: 85, color: 'bg-indigo-500' },
    { label: 'Tue', value: 60, color: 'bg-indigo-500' },
    { label: 'Wed', value: 95, color: 'bg-purple-500' },
    { label: 'Thu', value: 45, color: 'bg-indigo-500' },
    { label: 'Fri', value: 70, color: 'bg-indigo-500' },
    { label: 'Sat', value: 30, color: 'bg-pink-500' },
    { label: 'Sun', value: 50, color: 'bg-indigo-500' }
  ];

  return (
    <RoleGuard allowedRoles={['Admin', 'Editor', 'Viewer']}>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-205/60 dark:border-slate-850/60 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-905 dark:text-white flex items-center">
              <Eye className="w-7 h-7 mr-2 text-emerald-500" />
              Viewer Console & Analytics
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Read-Only Data Hub. Verified for <span className="font-semibold text-emerald-500">Admin</span>, <span className="font-semibold text-emerald-500">Editor</span>, and <span className="font-semibold text-emerald-500">Viewer</span> credentials.
            </p>
          </div>
          
          <button
            onClick={handleExport}
            className="inline-flex items-center justify-center px-4 py-2 border border-slate-300 dark:border-slate-650 rounded-xl text-sm font-bold text-slate-705 dark:text-slate-300 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm cursor-pointer"
          >
            <Download className="w-4.5 h-4.5 mr-2" />
            Export System Logs
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* System Traffic Chart (Mock HTML) */}
          <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-indigo-500" />
              Weekly Login Traffic (Simulated Claims Checked)
            </h3>

            {/* Vertical Bar Chart Wrapper */}
            <div className="flex items-end justify-between h-48 px-4 border-b border-slate-100 dark:border-slate-700 pb-2">
              {chartData.map((bar, index) => (
                <div key={index} className="flex flex-col items-center flex-1 group">
                  {/* Tooltip value */}
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1 font-mono">
                    {bar.value}%
                  </span>
                  {/* Visual Bar */}
                  <div
                    className={`w-8 sm:w-10 rounded-t-lg transition-all duration-500 ease-out hover:brightness-110 ${bar.color}`}
                    style={{ height: `${bar.value}%` }}
                  ></div>
                  {/* X Axis Label */}
                  <span className="text-xs text-slate-400 dark:text-slate-500 mt-2 font-semibold">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mt-4 px-2 font-medium">
              <span>Traffic Source: JWT Requests</span>
              <span>Total Authentications: 1,425 / week</span>
            </div>
          </div>

          {/* Database Info Widget */}
          <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
              <Database className="w-5 h-5 mr-2 text-indigo-500" />
              Claims Database Status
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 rounded-xl space-y-1">
                <div className="text-slate-400 font-semibold uppercase tracking-wider text-[9px]">Server Node</div>
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block mr-2 animate-pulse"></span>
                  sandbox-node-eu-01 (Online)
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 rounded-xl space-y-1">
                <div className="text-slate-400 font-semibold uppercase tracking-wider text-[9px]">Active JWT Keys</div>
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                  <span>RS256 & HS256 Protocols</span>
                  <span className="text-[10px] bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono">1.3.2</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 rounded-xl space-y-1">
                <div className="text-slate-400 font-semibold uppercase tracking-wider text-[9px]">Audit Trail Log Integrity</div>
                <div className="font-bold text-slate-850 dark:text-slate-250 flex items-center">
                  <FileText className="w-4.5 h-4.5 text-indigo-500 mr-2 shrink-0" />
                  SHAKE-128 checksum valid
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </RoleGuard>
  );
};

export default ViewerPage;
