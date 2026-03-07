import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'user' | 'supplier' | 'admin';

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  balance: number;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role?: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSupplier: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data
const MOCK_USERS: Record<string, User> = {
  'admin': {
    id: 1,
    username: 'admin',
    email: 'admin@aiquilweb.com',
    role: 'admin',
    balance: 999999,
  },
  'user': {
    id: 2,
    username: 'user001',
    email: 'user001@example.com',
    role: 'user',
    balance: 234.50,
  },
  'supplier': {
    id: 3,
    username: 'supplier_minimax',
    email: 'api@minimax.com',
    role: 'supplier',
    balance: 15234.50,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (username: string, password: string, role?: UserRole): Promise<boolean> => {
    // Mock authentication - in real app, this would call an API
    if (password === 'admin' || password === '123456') {
      let userData: User;
      
      if (username.includes('admin')) {
        userData = MOCK_USERS['admin'];
      } else if (username.includes('supplier') || role === 'supplier') {
        userData = MOCK_USERS['supplier'];
      } else {
        userData = MOCK_USERS['user'];
      }
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const isAdmin = user?.role === 'admin';
  const isSupplier = user?.role === 'supplier';

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated: !!user,
      isAdmin,
      isSupplier,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
