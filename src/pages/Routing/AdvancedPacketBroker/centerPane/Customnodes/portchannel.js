import React, { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";
import { Card, CardBody, CardHeader } from "react-bootstrap";
import { BsEthernet } from "react-icons/bs";

import { useSelector, useDispatch } from "react-redux";

const leftHandleStyle = { left: -5, top: 60, backgroundColor: "#d6d7f3" };
const rightHandleStyle = { right: -5, top: 60, backgroundColor: "#d6d7f3" };

function Portchannel({ data, isConnectable, onCreateMap }) {
    const PortchannelLabel = data?.label;
    const PortchanelData = useSelector((state) => state?.Interface_reducer?.interfaceData?.portChannelDTOList);
    const matchingPortChannel = PortchanelData?.find(item => item?.name === PortchannelLabel);
    const MatchingPortChannelMembers = matchingPortChannel?.memberPorts
    const memberPorts = MatchingPortChannelMembers || data?.portchannelData?.memberPorts || [];
    return (
        <>
            <Handle
                type="target"
                position={Position.Left}
                style={leftHandleStyle}
                isConnectable={isConnectable}
            />
            <Handle
                type="source"
                position={Position.Right}
                style={rightHandleStyle}
                isConnectable={isConnectable}
            />
            <Card id="portChannelNode">
                <CardBody>
                    <CardHeader id="nodeTitle" className="text-info">
                        {PortchannelLabel}
                    </CardHeader>
                    {memberPorts.length > 0 ? (
                        <div id="memberPortsContainer">
                            {memberPorts.map((port, index) => (
                                <div key={index} id="member">
                                    <div className="border rounded-3 custom-node-background member-node">
                                        <span htmlFor="text" className="ps-2 text-dark">
                                            <BsEthernet />{port}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <Card id="NoMemberPort">
                            <CardBody>
                                <Card.Text>No Member Ports</Card.Text>
                            </CardBody>
                        </Card>
                    )}
                </CardBody>
            </Card>
        </>
    );
}

export default Portchannel;