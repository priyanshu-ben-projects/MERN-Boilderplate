/**
 * Application Providers
 *
 * Wraps the application with necessary context providers.
 * Currently includes the authentication provider.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 * @returns {React.ReactNode} Wrapped application
 */

import { AuthProvider } from "../features/auth/providers/AuthProvider";

export const Providers = ({ children }) => {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );  
};