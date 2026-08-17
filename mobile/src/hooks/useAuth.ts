import { useState } from 'react';
import { UserProfile } from '../types';
import { mockUserProfile } from '../constants/mockData';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>(mockUserProfile);
  const [loading, setLoading] = useState<boolean>(false);

  const loginWithGoogle = async () => {
    setLoading(true);
    // Simulate OAuth handshake
    setTimeout(() => {
      setIsAuthenticated(true);
      setUser(mockUserProfile);
      setLoading(false);
    }, 1000);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updated }));
  };

  return {
    isAuthenticated,
    user,
    loading,
    loginWithGoogle,
    logout,
    updateProfile,
  };
}
