import React, { createContext, useState, useContext } from 'react'

export const AuthContext = createContext(null)

function AuthProvider({children}) {
    const [user,setUser] = useState(null);

    const login = (username , password) =>{
      if (username && password){
        setUser({username});
        return true;
      }
      return false;

    }

    const logout = () => setUser(null)
   
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;

export function useAuth() {
  return useContext(AuthContext);
}
