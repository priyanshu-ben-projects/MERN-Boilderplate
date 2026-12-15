

import axios from "axios";

/**
 * Pre-configured Axios instance for API requests.
 *
 * - `baseURL` is taken from `VITE_API_URL`, falling back to
 *   `http://localhost:5000/api` for local development.
 * - `withCredentials` is enabled so cookies (e.g. auth tokens)
 *   are sent with cross-origin requests.
 * - Defaults `Content-Type` to `application/json`.
 *
 * @type {import("axios").AxiosInstance}
 */

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;