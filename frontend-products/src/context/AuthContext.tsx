import React, { createContext, useState, useContext, useEffect } from "react";
import type { ReactNode } from "react";

interface AuthContextType {
  jwtToken: string;
  setJwtToken: React.Dispatch<React.SetStateAction<string>>;
}

const defaultAuthContext: string = "";

export const AuthContext = createContext<AuthContextType>({
  jwtToken: "",
  setJwtToken: () => {},
});

export const useAuthContext = () => {
  const context: AuthContextType = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("AuthContext debe ser usado con un Provider");
  }

  return context;
};

interface AuthContextProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthContextProps) => {
  const [jwtToken, setJwtToken] = useState<string>(defaultAuthContext);

  useEffect(() => {
    const inicializarToken = () => {
      const tokenGuardado = sessionStorage.getItem("jwtToken");

      if (tokenGuardado) setJwtToken(tokenGuardado);
    };

    inicializarToken();
  }, []);

  return (
    <AuthContext.Provider value={{ jwtToken, setJwtToken }}>
      {children}
    </AuthContext.Provider>
  );
};
