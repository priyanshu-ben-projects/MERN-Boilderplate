/**
 * Custom hook for accessing the authentication context.
 *
 * Returns the value provided by `AuthProvider`, which contains:
 * - `user` - the authenticated user object, or `null`
 * - `setUser` - setter for the user object
 * - `isAuthenticated` - boolean derived from `user`
 * - `loading` - true while the initial profile fetch is in flight
 * - `refreshAuth` - function to re-fetch the current profile
 *
 * @returns {{ value: Object }} The `AuthContext` value
 * @throws {Error} If used outside of `AuthProvider`
 * @example
 * ```javascript
 * const { value: { user, isAuthenticated, loading } } = useAuth();
 * ```
 */

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};