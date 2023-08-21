import React from "react";
import { Grid } from "gridjs-react";

const OcnosL2VpnConfig = () => {
    const data = [
        ["VPN001", "VPN 1", "Sample VPN description", "L3 VPN", "AC1", "Interface1, Interface2", "Neighbour", "BGP"],
        ["VPN002", "VPN 2", "Another VPN description", "L2 VPN", "AC2", "Interface3, Interface4", "Neighbour", "LDP"],
        ["VPN003", "VPN 3", "Yet another VPN description", "L3 VPN", "AC3", "Interface5, Interface6", "Neighbour", "OSPF"],
        // Add more rows as needed
    ];

    const columns = [
        "VPN ID",
        "Name",
        "Description",
        "Type",
        "AC Interface",
        "Network Interfaces",
        "Neighbour",
        "Signalling protocol"
    ];

    return (
        <div style={{ padding: "70px" }}>
            <Grid
                data={data}
                columns={columns}
                search={true}
                sort={true}
                pagination={{
                    enabled: true,
                    limit: 5
                }}
                resizable={true}
            />
        </div>
    );
};

export default OcnosL2VpnConfig;
