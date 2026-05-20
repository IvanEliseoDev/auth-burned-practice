import { create } from "zustand";
import type { AuthState } from "../interface/authstate.interface";
import { MOCK_USERS } from "../../mock/UserMock";

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,

  login: (username, password) => {
    const foundUser = MOCK_USERS.find(
      (usuario) => usuario.username.toLowerCase() === username.toLowerCase() && usuario.password === password
    );
    if (foundUser) {
      set({
        isAuthenticated: true,
        user: { username: foundUser.username, role: foundUser.role }
      });
      return true;
    }
    return false; 
  },
  logout: () => set({ isAuthenticated: false, user: null }),
}));