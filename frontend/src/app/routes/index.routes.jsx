/**
 * Main router configuration using react-router-dom
 * Combines auth and public routes
 * Uses createBrowserRouter for better performance and SEO
 * Supports nested routes and route-based code splitting
 * Provides type safety and better error handling
 * Centralized route management for the entire application
 * Easy to extend and maintain
 * Follows single responsibility principle
 * Modular and organized code structure
 * Clear separation of concerns
 */

import { createBrowserRouter } from "react-router-dom";
import authRoutes from "./auth.routes";
import publicRoutes from "./public.routes";

const routes = createBrowserRouter([
  ...authRoutes,
  ...publicRoutes,
]);

export default routes;

