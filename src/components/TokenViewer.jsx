import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Copy, Check, Terminal, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const TokenViewer = () => {
  const { token } = useAuth();
  const [copied, setCopied] = useState(false);
  const [showToken, setShowToken] = useState(true);

  if (!token) return null;

  // Split token parts
  const tokenParts = token.split('.');
  const headerEncoded = tokenParts[0] || '';
  const payloadEncoded = tokenParts[1] || '';
  const signatureEncoded = tokenParts[2] || '';

  // Decode helper
  const decodeString = (str) => {
    try {
      return JSON.stringify(JSON.parse(atob(str.replace(/-/g, '+').replace(/_/g, '/'))), null, 2);
    } catch (e) {
      return 'Invalid Data';
    }
  };

  const headerDecoded = decodeString(headerEncoded);
  const payloadDecoded = decodeString(payloadEncoded);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(token);
    setCopied(true);
    toast.success("JWT copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
          <Terminal className="w-5 h-5 mr-2 text-indigo-650 dark:text-indigo-400" />
          JSON Web Token (JWT) Debugger
        </h3>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowToken(!showToken)}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            title={showToken ? "Mask token" : "Show token"}
          >
            {showToken ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
          </button>
          
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-350 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl transition-all hover:border-slate-300 dark:hover:border-slate-650 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Token'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Encoded Section */}
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-extrabold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-2">
              Encoded JWT
            </h4>
            <div className="p-4 bg-slate-950 dark:bg-slate-950/70 border border-slate-900/50 rounded-2xl min-h-[220px] font-mono text-sm leading-relaxed overflow-y-auto max-h-[300px]">
              {showToken ? (
                <div className="break-words select-all">
                  <span className="text-rose-500 dark:text-rose-400" title="JWT Header (Algorithm & Token Type)">{headerEncoded}</span>
                  <span className="text-slate-400">.</span>
                  <span className="text-purple-500 dark:text-purple-400" title="JWT Payload (Claims / User Data)">{payloadEncoded}</span>
                  <span className="text-slate-400">.</span>
                  <span className="text-cyan-500 dark:text-cyan-400" title="JWT Signature (Verifies integrity)">{signatureEncoded}</span>
                </div>
              ) : (
                <div className="text-slate-650 tracking-widest break-all select-none">
                  ••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-105 dark:border-slate-850 p-4 rounded-xl space-y-2 text-xs">
            <div className="font-semibold text-slate-700 dark:text-slate-300">How to read this token:</div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-rose-500 dark:bg-rose-400 rounded-sm"></span>
              <span className="text-slate-550 dark:text-slate-400 font-medium">Header: Alg & Token metadata</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-purple-500 dark:bg-purple-400 rounded-sm"></span>
              <span className="text-slate-550 dark:text-slate-400 font-medium">Payload: User properties and claims (iat, exp, role)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-cyan-500 dark:bg-cyan-400 rounded-sm"></span>
              <span className="text-slate-550 dark:text-slate-400 font-medium">Signature: Verifies that the packet hasn't been altered</span>
            </div>
          </div>
        </div>

        {/* Decoded Section */}
        <div className="space-y-4">
          {/* Header */}
          <div>
            <h4 className="text-xs font-extrabold text-rose-500 uppercase tracking-wider mb-2 flex items-center">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full inline-block mr-2"></span>
              Decoded Header: Metadata
            </h4>
            <pre className="p-4 bg-slate-950 dark:bg-slate-950/70 border border-slate-900/50 rounded-2xl font-mono text-xs text-rose-400 overflow-x-auto">
              {headerDecoded}
            </pre>
          </div>

          {/* Payload */}
          <div>
            <h4 className="text-xs font-extrabold text-purple-500 uppercase tracking-wider mb-2 flex items-center">
              <span className="w-2.5 h-2.5 bg-purple-500 rounded-full inline-block mr-2"></span>
              Decoded Payload: Claims
            </h4>
            <pre className="p-4 bg-slate-950 dark:bg-slate-950/70 border border-slate-900/50 rounded-2xl font-mono text-xs text-purple-400 overflow-x-auto">
              {payloadDecoded}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenViewer;
