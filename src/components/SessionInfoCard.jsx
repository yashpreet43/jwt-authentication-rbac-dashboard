import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, Key, ShieldCheck, Hourglass } from 'lucide-react';

const SessionInfoCard = () => {
  const { loginTime, expiryTime, isAuthenticated } = useAuth();
  const [timeLeft, setTimeLeft] = useState('00m 00s');
  const [progressPercent, setProgressPercent] = useState(100);

  useEffect(() => {
    if (!expiryTime || !loginTime) return;

    const loginMs = new Date(loginTime).getTime();
    const expiryMs = expiryTime * 1000;
    const totalDurationMs = expiryMs - loginMs;

    const updateTimer = () => {
      const now = Date.now();
      const remainingMs = expiryMs - now;

      if (remainingMs <= 0) {
        setTimeLeft('Expired');
        setProgressPercent(0);
        return;
      }

      // Calculate progress percentage
      const elapsedMs = now - loginMs;
      const progress = Math.max(0, Math.min(100, 100 - (elapsedMs / totalDurationMs) * 100));
      setProgressPercent(progress);

      const totalSecs = Math.floor(remainingMs / 1000);
      const hours = Math.floor(totalSecs / 3600);
      const minutes = Math.floor((totalSecs % 3600) / 60);
      const seconds = totalSecs % 60;

      let timerString = '';
      if (hours > 0) {
        timerString += `${hours}h `;
      }
      timerString += `${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
      setTimeLeft(timerString);
    };

    updateTimer();
    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, [expiryTime, loginTime]);

  const formatTimestamp = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const getProgressColor = (percent) => {
    if (percent < 20) return 'bg-rose-500';
    if (percent < 50) return 'bg-amber-500';
    return 'bg-indigo-600 dark:bg-indigo-500';
  };

  if (!isAuthenticated) return null;

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
        <Clock className="w-5 h-5 mr-2 text-indigo-650 dark:text-indigo-400" />
        Session Information
      </h3>

      <div className="space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-slate-500 dark:text-slate-400">Session Life</span>
            <span className={`font-mono font-bold ${progressPercent < 20 ? 'text-rose-500 animate-pulse' : 'text-indigo-650 dark:text-indigo-400'}`}>
              {timeLeft} left
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${getProgressColor(progressPercent)}`}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
            <ShieldCheck className="w-4 h-4 text-emerald-500 mr-2.5 shrink-0" />
            <div>
              <div className="text-slate-400 font-semibold">Auth Status</div>
              <div className="font-bold text-slate-800 dark:text-slate-250">Authenticated</div>
            </div>
          </div>

          <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
            <Clock className="w-4 h-4 text-indigo-500 mr-2.5 shrink-0" />
            <div>
              <div className="text-slate-400 font-semibold">Login Time</div>
              <div className="font-bold text-slate-800 dark:text-slate-250">{formatTimestamp(loginTime)}</div>
            </div>
          </div>

          <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
            <Hourglass className="w-4 h-4 text-purple-500 mr-2.5 shrink-0" />
            <div>
              <div className="text-slate-400 font-semibold">Expiry Time</div>
              <div className="font-bold text-slate-800 dark:text-slate-250">
                {expiryTime ? formatTimestamp(new Date(expiryTime * 1000).toISOString()) : 'N/A'}
              </div>
            </div>
          </div>

          <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-850">
            <Key className="w-4 h-4 text-amber-500 mr-2.5 shrink-0" />
            <div>
              <div className="text-slate-400 font-semibold">Auth Protocol</div>
              <div className="font-bold text-slate-800 dark:text-slate-250">JWT Bearer</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionInfoCard;
