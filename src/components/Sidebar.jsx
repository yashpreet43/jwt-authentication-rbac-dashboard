import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { hasPermission } from '../utils/permissions';
import {
  LayoutDashboard,
  ShieldAlert,
  FileEdit,
  Eye,
  GitBranch,
  Settings,
  LogOut,
  X,
  UserCheck
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  if (!user) return null;

  // List of links and their required permissions
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
      permission: "dashboard"
    },
    {
      name: "Admin Console",
      path: "/admin",
      icon: <ShieldAlert className="w-5 h-5" />,
      permission: "manage_users"
    },
    {
      name: "Content Editor",
      path: "/editor",
      icon: <FileEdit className="w-5 h-5" />,
      permission: "edit"
    },
    {
      name: "Viewer Console",
      path: "/viewer",
      icon: <Eye className="w-5 h-5" />,
      permission: "view_reports"
    },
    {
      name: "Auth Lifecycle",
      path: "/flow",
      icon: <GitBranch className="w-5 h-5" />,
      permission: "dashboard" // accessible to all authenticated
    },
    {
      name: "Profile Settings",
      path: "/settings",
      icon: <Settings className="w-5 h-5" />,
      permission: "dashboard" // accessible to all authenticated
    }
  ];

  // Filter items based on active role
  const visibleItems = menuItems.filter((item) => hasPermission(user.role, item.permission));

  const activeClass = "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold text-white bg-indigo-600 dark:bg-indigo-500 shadow-md shadow-indigo-650/15 transition-all";
  const inactiveClass = "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-650 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all";

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-205/80 dark:border-slate-850/80 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header (redundant for desktop, useful for mobile close) */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-100 dark:border-slate-850/80 lg:hidden">
          <span className="font-bold text-slate-900 dark:text-white">Navigation</span>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Mini Card */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-850/80">
          <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-550 flex items-center justify-center font-bold text-white shadow-sm shrink-0">
              {user.avatarInitials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-850 dark:text-slate-200 truncate">
                {user.name}
              </p>
              <span className="inline-flex items-center text-[10px] font-extrabold uppercase text-indigo-650 dark:text-indigo-400">
                <UserCheck className="w-3 h-3 mr-0.5" />
                {user.role}
              </span>
            </div>
          </div>
        </div>

        {/* Links Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {visibleItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Logout */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-850/80">
          <button
            onClick={logout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
