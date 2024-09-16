import React, { useEffect } from "react";
import AdvancedPacketBroker from "./PacketBrokerThreePane";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AdvancedPacketBrokerProvider } from "./PacketBrokerThreePane/Context/Context";
import Home from "../../Home";

const PacketBrokerNewDesign = () => {
    useEffect(() => {
        console.log('PacketBrokerNewDesign component has been rendered');
    });

    return (
        <React.Fragment>
            <ToastContainer />
            <Home/>
            <AdvancedPacketBrokerProvider>
                <AdvancedPacketBroker />
            </AdvancedPacketBrokerProvider>
        </React.Fragment>
    );
};

export default PacketBrokerNewDesign;