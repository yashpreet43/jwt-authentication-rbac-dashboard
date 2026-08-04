import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';
import toast from 'react-hot-toast';

const RoleGuard = ({ allowedRoles, children }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const hasAccess = user && allowedRoles.includes(user.role);

  useEffect(() => {
    if (!hasAccess && user) {
      setShowModal(true);
      toast.error(`Access Denied: ${user.role} role is unauthorized.`, {
        id: 'access-denied-toast',
      });
    }
  }, [hasAccess, user]);

  if (!user) {
    return null;
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors duration-300 p-4">
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl max-w-md w-full shadow-2xl p-6 relative overflow-hidden transition-all duration-300 transform scale-100">
            {/* Ambient Red Glow */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-rose-500/10 rounded-full blur-xl pointer-events-none"></div>
            
            <div className="flex items-center space-x-3 text-rose-600 dark:text-rose-400 mb-4">
              <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-xl">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Access Denied</h3>
                <p className="text-xs text-rose-500 dark:text-rose-400/80 font-medium">RBAC Security Violation</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <p className="text-sm text-slate-600 dark:text-slate-350">
                You attempted to access a page that requires a higher authorization level.
              </p>
              
              <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Your Current Role:</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/30 rounded-full">{user.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Required Role(s):</span>
                  <span className="font-semibold text-rose-600 dark:text-rose-400 px-2 py-0.5 bg-rose-50 dark:bg-rose-950/30 rounded-full">
                    {allowedRoles.join(' / ')}
                  </span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Authorization System:</span>
                  <span className="font-mono text-slate-600 dark:text-slate-400">RoleGuard_v1.3</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Authentication headers (JWT) are valid, but your token payload does not satisfy the claims policy for this path.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => navigate(-1)}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors shadow-md shadow-indigo-600/10"
              >
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default RoleGuard;
