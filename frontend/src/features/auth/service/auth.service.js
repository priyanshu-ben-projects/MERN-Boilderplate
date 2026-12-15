import api from "../../../lib/axios";

export const authService = {
  login: async (data) => {
    const response = await api.post("/auth/login", data);
    return response.data;
  },
  logout: async () => {
    const response = await api.post("/auth/logout");
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },
  register: async (data) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },
  googleLogin: async () => {
    const response = await api.get("/auth/google");
    return response.data;
  },
};

export default authService;

