import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { UncontrolledTooltip } from 'reactstrap';
import { LiaChevronCircleUpSolid } from "react-icons/lia";
import { LiaChevronCircleDownSolid } from "react-icons/lia";
import { BsEthernet } from "react-icons/bs";
const labelStyle = {
    display: 'flex',
    alignItems: 'center',
};
const leftHandleStyle = { left: 15, top: 43, backgroundColor: "#d6d7f3" };
const rightHandleStyle = { right: 15, top: 43, backgroundColor: "#d6d7f3" };

function Interface({ data, isConnectable }) {
    return (
        <>
            <Handle style={leftHandleStyle} type="target" position={Position.Left} isConnectable={1} />
            <Handle style={rightHandleStyle} type="source" position={Position.Right} isConnectable={1} />
            <div style={labelStyle}>
                <div style={{ border: '2px solid red' }} className="container border rounded-3 custom-node-background d-flex align-items-center justify-content-between p-2">
                    <div>
                        {data?.interfaceData?.operationStatus?.toLowerCase() === "up" ? (
                            <div><LiaChevronCircleUpSolid
                                className="fs-2"
                                style={{ color: "green" }}
                                id='up'
                            />
                                <UncontrolledTooltip placement="bottom" target="up">
                                    This Port is UP
                                </UncontrolledTooltip></div>
                        ) : (
                            <div> <LiaChevronCircleDownSolid
                                className="fs-2"
                                style={{ color: "red" }}
                                id='down'
                            />
                                <UncontrolledTooltip placement="bottom" target="down">
                                    This Port Is Down
                                </UncontrolledTooltip></div>

                        )}
                    </div>
                    <span htmlFor="text" className="ps-2 text-dark">
                        {data.label}
                    </span>
                </div>
            </div>
        </>
    );
}

export default memo(Interface);