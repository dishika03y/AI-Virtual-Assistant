import React from "react";
import { createContext } from "react";

export const userDataContext = createContext();

const UserContext = ({ children }) => {
  const serverURL = "http://localhost:8000";
  const value = {
    serverURL,
  };
  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
};

export default UserContext;
