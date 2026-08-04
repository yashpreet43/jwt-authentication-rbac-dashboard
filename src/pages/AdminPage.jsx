import React, { useState } from 'react';
import RoleGuard from '../components/RoleGuard';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Users, ToggleLeft, ToggleRight, Trash2, Edit2, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPage = () => {
  const { user } = useAuth();
  
  // Local state for toggles
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [rotateSecrets, setRotateSecrets] = useState(false);
  const [ipPinning, setIpPinning] = useState(false);

  // Local state for mock user list
  const [usersList, setUsersList] = useState([
    { id: 'usr-1', name: 'Admin User', email: 'admin@example.com', role: 'Admin', status: 'Active' },
    { id: 'usr-2', name: 'Editor User', email: 'editor@example.com', role: 'Editor', status: 'Active' },
    { id: 'usr-3', name: 'Viewer User', email: 'viewer@example.com', role: 'Viewer', status: 'Active' },
    { id: 'usr-4', name: 'External Contributor', email: 'contrib@example.com', role: 'Editor', status: 'Pending' }
  ]);

  const handleDeleteUser = (id, name) => {
    if (id === 'usr-1') {
      toast.error("Security policy violation: Cannot delete primary Admin.");
      return;
    }
    setUsersList(usersList.filter(u => u.id !== id));
    toast.success(`Deleted user "${name}" successfully.`);
  };

  const handleCreateUser = () => {
    toast.error("Create User action blocked. Laboratory Sandbox is in read-write simulation mode.");
  };

  const handleToggle = (setting, state, setter) => {
    setter(!state);
    toast.success(`${setting} setting is now ${!state ? 'ENABLED' : 'DISABLED'}`);
  };

  return (
    <RoleGuard allowedRoles={['Admin']}>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-205/60 dark:border-slate-850/60 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-905 dark:text-white flex items-center">
              <ShieldCheck className="w-7 h-7 mr-2 text-rose-500" />
              Admin Security Console
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Restricted Area. Validated for <span className="font-semibold text-rose-500">Admin</span> credentials only.
            </p>
          </div>
          
          <button
            onClick={handleCreateUser}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-xl text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-md shadow-rose-650/15 transition-all cursor-pointer"
          >
            <UserPlus className="w-4.5 h-4.5 mr-2" />
            Add User Claim
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* User Management Module */}
          <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-indigo-500" />
              Role Mapping Database
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role Claim</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-750 text-sm">
                  {usersList.map((usr) => (
                    <tr key={usr.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-750/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-800 dark:text-slate-250">{usr.name}</div>
                        <div className="text-xs text-slate-450 dark:text-slate-400">{usr.email}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${
                          usr.role === 'Admin' 
                            ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/30'
                            : usr.role === 'Editor'
                            ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30'
                            : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30'
                        }`}>
                          {usr.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full ${usr.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} title={usr.status}></span>
                        <span className="ml-1.5 text-xs text-slate-550 dark:text-slate-400 font-semibold">{usr.status}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-1.5">
                        <button
                          onClick={() => toast.error(`Policy Warning: Direct edit disabled. Modify via Settings panel.`)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                          title="Edit User"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(usr.id, usr.name)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                          title="Delete Claim"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Settings Security Panel */}
          <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
              <ShieldCheck className="w-5 h-5 mr-2 text-rose-500" />
              Access Policy Switches
            </h3>
            
            <div className="space-y-4">
              {/* Toggle 1: MFA */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-850">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-250">Enforce MFA</div>
                  <div className="text-[10px] text-slate-405 dark:text-slate-400">All logins require OTP</div>
                </div>
                <button
                  onClick={() => handleToggle("Multi-Factor Authentication", mfaEnabled, setMfaEnabled)}
                  className="text-indigo-600 dark:text-indigo-400 transition-all transform hover:scale-105"
                >
                  {mfaEnabled ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>

              {/* Toggle 2: Secret Rotation */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-850">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-250">Secret Rotation (24h)</div>
                  <div className="text-[10px] text-slate-405 dark:text-slate-400">Auto invalidates old tokens</div>
                </div>
                <button
                  onClick={() => handleToggle("JWT Secret Rotation", rotateSecrets, setRotateSecrets)}
                  className="text-indigo-600 dark:text-indigo-400 transition-all transform hover:scale-105"
                >
                  {rotateSecrets ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>

              {/* Toggle 3: IP Pinning */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-850">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-250">IP Pinning</div>
                  <div className="text-[10px] text-slate-405 dark:text-slate-400">Tokens locked to client IP</div>
                </div>
                <button
                  onClick={() => handleToggle("Session IP Pinning", ipPinning, setIpPinning)}
                  className="text-indigo-600 dark:text-indigo-400 transition-all transform hover:scale-105"
                >
                  {ipPinning ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>
            </div>
            
            <div className="text-[10px] text-slate-450 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl leading-relaxed">
              <strong>Notice:</strong> These switches are connected to the mock security logic. Toggling them triggers visual indicators and registers events in the global Activity Log.
            </div>
          </div>

        </div>

      </div>
    </RoleGuard>
  );
};

export default AdminPage;
