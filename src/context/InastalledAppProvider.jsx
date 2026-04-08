import React, { createContext, useState } from "react";
export const InastalledAppContext = createContext();

const InastalledAppProvider = ({ children }) => {
  const [inastalledApp, setInastalledApp] = useState([]);
  const data = {
    inastalledApp,
    setInastalledApp,
  };
  return (
    <InastalledAppContext.Provider value={data}>
      {children}
    </InastalledAppContext.Provider>
  );
};

export default InastalledAppProvider;
