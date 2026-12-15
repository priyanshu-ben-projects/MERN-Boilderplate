/**
 * @file AuthProvider.jsx
 * @module auth/providers/AuthProvider
 * @description
 * Auth context provider that manages the authenticated user's state.
 * On mount it fetches the current user's profile via the auth service
 * and exposes auth state to the rest of the application through
 * `AuthContext`.
 */

import { AuthContext } from "../context/AuthContext";
import { useState, useCallback, useEffect } from "react";
import getProfile from "../service/auth.service";


/**
 * Provides authentication state to descendant components.
 *
 * Holds the current `user` object and a `loading` flag while the
 * initial profile request is in flight. `refreshAuth` re-fetches
 * the profile from the server and updates `user` accordingly.
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Components that consume auth context
 * @returns {JSX.Element} The `AuthContext` provider wrapping `children`
 */


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    try {
      const response = await getProfile();
      setUser(response.data.user ?? null);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const isAuthenticated = Boolean(user);

  const value = {
    user,
    setUser,
    isAuthenticated,
    loading,
    refreshAuth,
  };

  return (
    <AuthContext.Provider value={{ value }}>{children}</AuthContext.Provider>
  );
};
