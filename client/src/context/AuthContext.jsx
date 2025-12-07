import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, username, currency, xp }

  const login = async (username, password) => {
    // Mock API call for now, or real fetch if backend is running
    try {
        const res = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (data.success) {
            // Fetch full profile
            const profileRes = await fetch(`http://localhost:3001/api/user/${data.userId}`);
            const profile = await profileRes.json();
            setUser(profile);
            return true;
        }
        return false;
    } catch (e) {
        console.error("Login failed", e);
        return false;
    }
  };

  const register = async (username, password) => {
      try {
          const res = await fetch('http://localhost:3001/api/auth/register', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ username, password })
          });
          const data = await res.json();
          return data.success;
      } catch(e) {
          console.error(e);
          return false;
      }
  }

  const refreshProfile = async () => {
    if (!user) return;
    try {
        const profileRes = await fetch(`http://localhost:3001/api/user/${user.id}`);
        const profile = await profileRes.json();
        setUser(profile);
    } catch(e) { console.error(e); }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
