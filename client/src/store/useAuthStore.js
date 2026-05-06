import { create } from "zustand";
import api from "../lib/axios";

const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,

  setToken: (token) => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");

    set({ token });
  },

  setUser: (user) => set({ user }),

  fetchUser: async () => {
    try {
      const token = get().token || localStorage.getItem("token");

      if (!token) return null;

      const res = await api.get("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      set({
        user: res.data.user,
        token,
      });

      return res.data.user;
    } catch (err) {
      localStorage.removeItem("token");

      set({
        user: null,
        token: null,
      });

      return null;
    }
  },

  login: async (email, password) => {
    set({ loading: true });

    try {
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
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  register: async (payload) => {
    set({ loading: true });

    try {
      const res = await api.post("/api/auth/register", payload);

      localStorage.setItem("token", res.data.token);

      set({
        token: res.data.token,
        user: res.data.user,
        loading: false,
      });

      return res.data;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem("token");

    set({
      user: null,
      token: null,
    });
  },
}));

export default useAuthStore;
