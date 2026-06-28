import { defineStore } from "pinia";
import router from "@/router";

export const useAuthStore = defineStore("useAuthStore", {
  state: () => ({ loading: true, user: null as any }),
  actions: {
    setUser(payload: any) {
      this.user = payload;
      this.loading = false;
    },
    logout() {
      localStorage.clear();
      router.push("/").then(() => window.location.reload());
    },
  },
});
