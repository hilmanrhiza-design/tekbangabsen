export interface User {
  id: string;
  username: string;
  role: 'operator' | 'kepala_sekolah';
  name: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}