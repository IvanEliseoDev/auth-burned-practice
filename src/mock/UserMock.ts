export type UserRole = 'admin' | 'empleado';

export interface UserSession {
  username: string;
  role: UserRole;
}

export const MOCK_USERS = [
  { username: "admin", password: "123", role: "admin" as UserRole },
  { username: "ivan", password: "456", role: "empleado" as UserRole }
];