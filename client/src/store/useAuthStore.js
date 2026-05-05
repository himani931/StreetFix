import { create } from "zustand";
import api from "../lib/axios";

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,

  setToken: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },

  setUser: (user) => set({ user }),

  logout: () => {
    localStorage.removeItem("token");
    set({
      user: null,
      token: null,
    });
  },

  login: async (email, password) => {
    set({ loading: true });

    const res = await api.post("/api/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", res.data.token);

    set({
      token: res.data.token,
      user: res.data.user,
      loading: false,
    });

    return res.data;
  },

  register: async (payload) => {
    set({ loading: true });

    const res = await api.post("/api/auth/register", payload);

    localStorage.setItem("token", res.data.token);

    set({
      token: res.data.token,
      user: res.data.user,
      loading: false,
    });

    return res.data;
  },
}));

export default useAuthStore;
