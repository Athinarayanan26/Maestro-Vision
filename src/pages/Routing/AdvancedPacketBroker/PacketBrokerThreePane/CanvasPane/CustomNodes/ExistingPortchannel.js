import React, { memo, useState } from 'react';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { useSelector } from 'react-redux';
import { FaServer } from "react-icons/fa";
import { BsCheckCircle } from "react-icons/bs";
import { CgArrowLongRightL } from "react-icons/cg";
import { useStore } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { ReactComponent as SFPSVG } from '../../../../../../assets/images/packetbroker/sfp.svg';
export function ExistingPortchannel({ data, isConnectable, targetPosition = Position.Left, sourcePosition = Position.Right }) {
  const { EditMap } = useAdvancedPacketBroker();
  const [isHovered, setIsHovered] = useState(false);
  const portChannelData = useSelector((state) => state?.Interface_reducer?.interfaceData?.portChannelDTOList);
  const nodeId = useNodeId();
  const edges = useStore((store) => store.edges);
  const connected = edges.some(edge => edge.source === nodeId || edge.target === nodeId);
  const matchingInterface = portChannelData?.find(portchannel => portchannel.name === data.label);
  const isSelected = EditMap?.mapId === data?.mapData?.mapId;
  return (
    <>
      <Handle
        type="target"
        position={targetPosition}
        isConnectable={!connected && isConnectable}
        style={{ opacity: 0 , left: "-3%" }}
      />
      <Handle
        type="source"
        position={sourcePosition}
        isConnectable={!connected && isConnectable}
        style={{ opacity: 0 , right: "8%" }}
      />
      <Card
        className={`border border h-100 w-100 rounded-2 p-2`} 
         onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="row">
        <div className="col d-flex align-items-center" >
            <span htmlFor="text"><strong>
                {data.label.slice(0, -1)}<br />
                {data.label.slice(-1)}
              </strong></span>
            <SFPSVG className='existingethernet' />

          </div>
          <div className="col d-flex align-items-center flex-column justify-content-between" style={{ padding: '0 2px' }}>
            {matchingInterface?.adminStatus === 'down' ? (
              <i className='ri-arrow-down-s-fill fs-1 text-danger' />
            ) : matchingInterface?.adminStatus === 'up' ? (
              <i className='ri-arrow-up-s-fill fs-1 text-success' />
            ) : null}
            <CgArrowLongRightL />
            <p className='interfacespeedclass'>{matchingInterface?.speed || 'N/A'}</p>
          </div>
        </div>
        {isHovered && matchingInterface?.memberPorts && (
          <div className="mt-2">
            <strong>Member Ports:</strong>
            <ul className="list-unstyled">
              {matchingInterface.memberPorts.map((port, index) => (
                <li key={index}>{port}</li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </>
  );
}

export default memo(ExistingPortchannel);