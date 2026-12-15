/**
 * Application Router
 *
 * Provides client-side navigation using React Router.
 * Renders the application routes configured in `index.routes.js`.
 *
 * @returns {JSX.Element} The React Router provider.
 */

import { RouterProvider } from "react-router-dom";
import routes from "./routes/index.routes";

export default function Router() {
  return <RouterProvider router={routes} />;
}
