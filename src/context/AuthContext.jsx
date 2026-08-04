import React, { createContext, useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { generateMockJWT, decodeJWT, isTokenValid } from '../utils/jwtUtils';
import { mockUsers } from '../utils/mockUsers';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Theme state
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem('theme_preference');
    if (storedTheme) return storedTheme;
    // Default to system
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Activity logs state
  const [activityLogs, setActivityLogs] = useState(() => {
    const logs = localStorage.getItem('auth_activity_logs');
    return logs ? JSON.parse(logs) : [];
  });

  // Session info timestamps
  const [loginTime, setLoginTime] = useState(null);
  const [expiryTime, setExpiryTime] = useState(null);

  // Helper to add activity logs
  const logEvent = (event, email, role) => {
    const newLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      event,
      email,
      role,
      timestamp: new Date().toISOString()
    };
    setActivityLogs((prev) => {
      const updated = [newLog, ...prev].slice(0, 100); // keep last 100 logs
      localStorage.setItem('auth_activity_logs', JSON.stringify(updated));
      return updated;
    });
  };

  // Sync theme with HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme_preference', theme);
  }, [theme]);

  // Initial load token verification
  useEffect(() => {
    const initializeAuth = () => {
      const storedToken = localStorage.getItem('jwt_token');
      const storedLoginTime = localStorage.getItem('login_time');

      if (storedToken) {
        if (isTokenValid(storedToken)) {
          const decoded = decodeJWT(storedToken);
          if (decoded) {
            // Load custom settings if any exist
            const customSettings = localStorage.getItem(`profile_settings_${decoded.id}`);
            let name = decoded.name;
            let avatarInitials = decoded.role.slice(0, 2).toUpperCase();
            
            if (customSettings) {
              const settingsObj = JSON.parse(customSettings);
              name = settingsObj.name || name;
              avatarInitials = settingsObj.avatarInitials || avatarInitials;
            } else {
              // Get standard initials from mockUsers if match
              const match = mockUsers.find(u => u.id === decoded.id);
              if (match) avatarInitials = match.avatarInitials;
            }

            setUser({
              id: decoded.id,
              name,
              email: decoded.email,
              role: decoded.role,
              avatarInitials
            });
            setToken(storedToken);
            setLoginTime(storedLoginTime || new Date(decoded.iat * 1000).toISOString());
            setExpiryTime(decoded.exp);
            setIsAuthenticated(true);
          }
        } else {
          // Token exists but is expired on load
          localStorage.removeItem('jwt_token');
          localStorage.removeItem('login_time');
          toast.error("Session expired. Please log in again.", { id: 'session-expired-load' });
          logEvent("Session Expired (On Load)", "Expired Session", "N/A");
        }
      }
      setLoading(false);
    };

    // Simulate short network delay for loading spinner realism
    const timer = setTimeout(() => {
      initializeAuth();
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Set up auto-logout timer on token changes
  useEffect(() => {
    if (!token || !expiryTime) return;

    const remainingTimeMs = (expiryTime * 1000) - Date.now();
    
    if (remainingTimeMs <= 0) {
      handleAutoLogout();
      return;
    }

    const timer = setTimeout(() => {
      handleAutoLogout();
    }, remainingTimeMs);

    return () => clearTimeout(timer);
  }, [token, expiryTime]);

  const handleAutoLogout = () => {
    const expiredUserEmail = user ? user.email : "unknown@example.com";
    const expiredUserRole = user ? user.role : "Viewer";
    
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('login_time');
    setToken(null);
    setUser(null);
    setLoginTime(null);
    setExpiryTime(null);
    setIsAuthenticated(false);

    logEvent("Session Expired (Auto Logout)", expiredUserEmail, expiredUserRole);
    toast.error("Session expired. You have been logged out.", { id: 'session-expired-toast' });
  };

  const login = (email, password, rememberMe) => {
    // Find mock user
    const foundUser = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!foundUser) {
      toast.error("Invalid email or password");
      return false;
    }

    // Set token expiration: 1 hour if rememberMe, 5 minutes if not (for easy expiration demo)
    const expirationSeconds = rememberMe ? 3600 : 300;
    const generatedToken = generateMockJWT(foundUser, expirationSeconds);
    const decoded = decodeJWT(generatedToken);
    
    // Check if custom user settings exist in localstorage
    const customSettings = localStorage.getItem(`profile_settings_${foundUser.id}`);
    let finalName = foundUser.name;
    let finalInitials = foundUser.avatarInitials;
    if (customSettings) {
      const parsed = JSON.parse(customSettings);
      finalName = parsed.name || finalName;
      finalInitials = parsed.avatarInitials || finalInitials;
    }

    const authUser = {
      id: foundUser.id,
      name: finalName,
      email: foundUser.email,
      role: foundUser.role,
      avatarInitials: finalInitials
    };

    const currentLoginTime = new Date().toISOString();
    
    // Store in localStorage if rememberMe is enabled
    if (rememberMe) {
      localStorage.setItem('jwt_token', generatedToken);
      localStorage.setItem('login_time', currentLoginTime);
    } else {
      // In either case, let's keep it in localstorage for auto-refresh,
      // but the shorter expiration (5 min) handles the rememberMe difference!
      localStorage.setItem('jwt_token', generatedToken);
      localStorage.setItem('login_time', currentLoginTime);
    }

    setToken(generatedToken);
    setUser(authUser);
    setLoginTime(currentLoginTime);
    setExpiryTime(decoded.exp);
    setIsAuthenticated(true);

    logEvent("User Login", foundUser.email, foundUser.role);
    toast.success(`Welcome back, ${authUser.name}!`);
    return true;
  };

  const logout = () => {
    if (user) {
      logEvent("User Logout", user.email, user.role);
    }
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('login_time');
    setToken(null);
    setUser(null);
    setLoginTime(null);
    setExpiryTime(null);
    setIsAuthenticated(false);
    toast.success("Successfully logged out");
  };

  // Update user profile settings (name, initials) and persist in localStorage
  const updateProfileSettings = (name, avatarInitials) => {
    if (!user) return;
    const updatedUser = { ...user, name, avatarInitials };
    setUser(updatedUser);
    localStorage.setItem(
      `profile_settings_${user.id}`,
      JSON.stringify({ name, avatarInitials })
    );
    toast.success("Profile settings updated!");
  };

  const clearActivityLogs = () => {
    setActivityLogs([]);
    localStorage.removeItem('auth_activity_logs');
    toast.success("Activity logs cleared");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        loading,
        theme,
        setTheme,
        loginTime,
        expiryTime,
        activityLogs,
        login,
        logout,
        updateProfileSettings,
        clearActivityLogs,
        logEvent
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
