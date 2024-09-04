import React, { createContext, useContext, useState } from "react";
import { iseEmpty } from 'lodash';
import { useSelector } from "react-redux";
const SNMPContext = createContext();
export const SNMPContextProvider = ({ children }) => {
    const [SNMPData, setSNMPData] = useState(null);
    const contextValue = {
        SNMPData,
        setSNMPData
    }
    return (
        <SNMPContext.Provider value={contextValue}>
            {children}
        </SNMPContext.Provider>
    );
};

export const useSNMPContext = ( ) => useContext(SNMPContext);