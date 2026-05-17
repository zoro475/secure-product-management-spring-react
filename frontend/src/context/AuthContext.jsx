import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api, { setAccessToken, clearAccessToken } from '../api/axios';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Try to restore session on mount via silent refresh
  useEffect(() => {
    const silentRefresh = async () => {
      try {
        const response = await api.post('/auth/refresh');
        const { accessToken, username, roles } = response.data;
        setAccessToken(accessToken);
        setUser({ username, roles: typeof roles === 'string' ? roles.split(',') : Array.from(roles || []) });
      } catch (error) {
        // No valid refresh token - user needs to login
        clearAccessToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    silentRefresh();
  }, []);

  const login = useCallback(async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    const { accessToken, roles } = response.data;
    setAccessToken(accessToken);
    setUser({
      username: response.data.username,
      roles: typeof roles === 'string' ? roles.split(',') : Array.from(roles || []),
    });
    return response.data;
  }, []);

  const register = useCallback(async (username, email, password) => {
    const response = await api.post('/auth/register', { username, email, password });
    const { accessToken, roles } = response.data;
    setAccessToken(accessToken);
    setUser({
      username: response.data.username,
      roles: typeof roles === 'string' ? roles.split(',') : Array.from(roles || []),
    });
    return response.data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Logout anyway even if API call fails
    }
    clearAccessToken();
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
