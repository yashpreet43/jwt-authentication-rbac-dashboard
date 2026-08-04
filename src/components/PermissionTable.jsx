import React from 'react';
import { useAuth } from '../context/AuthContext';
import { PERMISSION_MATRIX } from '../utils/permissions';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

const PermissionTable = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:shadow-2xl overflow-hidden">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
        <ShieldCheck className="w-5 h-5 mr-2 text-indigo-650 dark:text-indigo-400" />
        RBAC Permission Matrix
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4 text-center">Dashboard</th>
              <th className="py-3 px-4 text-center">Edit</th>
              <th className="py-3 px-4 text-center">Delete</th>
              <th className="py-3 px-4 text-center">Settings</th>
              <th className="py-3 px-4 text-center">Reports</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-750">
            {PERMISSION_MATRIX.map((row) => {
              const isCurrentUserRole = user && user.role === row.role;
              
              return (
                <tr
                  key={row.role}
                  className={`text-sm transition-all duration-200 ${
                    isCurrentUserRole
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-l-4 border-indigo-600 dark:border-indigo-500 font-medium'
                      : 'hover:bg-slate-50/30 dark:hover:bg-slate-750/30'
                  }`}
                >
                  <td className="py-3.5 px-4 flex items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        row.role === 'Admin'
                          ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-450 border border-rose-100 dark:border-rose-900/30'
                          : row.role === 'Editor'
                          ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-650 dark:text-amber-450 border border-amber-100 dark:border-amber-900/30'
                          : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-650 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30'
                      }`}
                    >
                      {row.role}
                    </span>
                    {isCurrentUserRole && (
                      <span className="ml-2.5 text-[10px] font-extrabold uppercase bg-indigo-600 text-white px-2 py-0.5 rounded-md animate-pulse">
                        You
                      </span>
                    )}
                  </td>
                  
                  {Object.entries(row.permissions).map(([permName, val]) => (
                    <td key={permName} className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center">
                        {val ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-450 hover:scale-110 transition-transform" />
                        ) : (
                          <XCircle className="w-5 h-5 text-slate-300 dark:text-slate-650 hover:scale-110 transition-transform" />
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
        <span>The highlighted row denotes your current role and active capabilities. Your navigation tabs and action buttons adapt dynamically based on these values.</span>
      </div>
    </div>
  );
};

export default PermissionTable;
