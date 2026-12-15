/**
 * Main application component.
 * Renders the outlet for nested routes.
 */

import { Outlet } from "react-router-dom";
import "./App.css";

export default function App(){
  return <Outlet />;
}
