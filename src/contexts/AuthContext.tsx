import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface User {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
    role?: string;
  };
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  signin: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  signout: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    api.getSession().then(({ session }) => {
      if (session) {
        setUser(session.user as User);
        setAccessToken(session.access_token);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session) {
          setUser(session.user as User);
          setAccessToken(session.access_token);
        } else {
          setUser(null);
          setAccessToken(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signin = async (email: string, password: string) => {
    try {
      const { data, error } = await api.signin(email, password);
      
      if (error) {
        toast.error(error.message || 'Đăng nhập thất bại');
        throw error;
      }

      if (data?.session) {
        setUser(data.session.user as User);
        setAccessToken(data.session.access_token);
        toast.success('Đăng nhập thành công!');
      }
    } catch (error: any) {
      console.error('Sign in error:', error);
      throw error;
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    try {
      const { user: newUser, error } = await api.signup(email, password, name);
      
      if (error) {
        toast.error(error || 'Đăng ký thất bại');
        throw new Error(error);
      }

      toast.success('Đăng ký thành công! Vui lòng đăng nhập.');
    } catch (error: any) {
      console.error('Sign up error:', error);
      throw error;
    }
  };

  const signout = async () => {
    try {
      await api.signout();
      setUser(null);
      setAccessToken(null);
      toast.success('Đã đăng xuất');
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Đăng xuất thất bại');
    }
  };

  const isAdmin = user?.user_metadata?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        signin,
        signup,
        signout,
        isAdmin,
      }}
    >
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
