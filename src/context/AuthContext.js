import { createContext, useContext, useState } from 'react';

// Autenticação simulada: os usuários ficam só na memória enquanto o app está aberto.
// Para produção, troque estas funções por chamadas a um backend (Firebase, Supabase, API própria...).
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  function signUp({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error('Já existe uma conta com este e-mail.');
    }
    const newUser = { name: name.trim(), email: normalizedEmail, password };
    setUsers((prev) => [...prev, newUser]);
    setUser({ name: newUser.name, email: newUser.email });
  }

  function signIn({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email === normalizedEmail && u.password === password);
    if (!found) {
      throw new Error('E-mail ou senha incorretos.');
    }
    setUser({ name: found.name, email: found.email });
  }

  function signOut() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isGuest: !user, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa estar dentro de <AuthProvider>.');
  }
  return context;
}
