import type { Product } from "../../interface/product.interface";
import type { UserSession } from "../../mock/UserMock";


export interface AuthState {
  isAuthenticated: boolean;
  user: UserSession | null;
  login: (username: string, password: string) => boolean; // Retorna true si las credenciales son válidas
  logout: () => void;
}