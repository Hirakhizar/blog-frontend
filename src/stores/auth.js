import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null,
  }),
  actions: {
    async register(form) {
      // Backend call yahan karna hoga
      // Abhi ke liye dummy login
      this.user = { name: form.name, email: form.email };
      this.token = "dummyToken";
      localStorage.setItem("token", this.token);
    },

    async login(form) {
      // Dummy login logic
      this.user = { email: form.email };
      this.token = "dummyToken";
      localStorage.setItem("token", this.token);
    },

    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("token");
    },
  },
});
