import React from "react";
import { useSNMPContext } from "./snmpcontext";
import { SNMPContextProvider } from "./snmpcontext";
import SNMPConfiguration from "./snmpconfig";
import SNMPCommunity from "./snmpcommunity";
import SNMPTrap from "./snmptrap";
import SNMPUsers from "./snmpuser";
import SNMPInforms from "./snmpinforms";
const SNMPIndex = () => {
    const { SNMPData } = useSNMPContext;
    return (
        <React.Fragment>
            <SNMPContextProvider/>
            <SNMPConfiguration/>
            <SNMPInforms/>
            <SNMPCommunity />
            <SNMPUsers/>
            <SNMPContextProvider/>
        </React.Fragment>
    );
};

export default SNMPIndex;