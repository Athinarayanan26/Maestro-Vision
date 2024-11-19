import React, { memo, useState } from 'react';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { useSelector } from 'react-redux';
import { CgArrowLongRightL } from "react-icons/cg";
import { useStore } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/port.svg';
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
      />
        
        <div
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)} >
        <div style={{ marginBottom: '5px' }} >
          <InterfaceSVG />
        </div>
        <div >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-25px' }}>
          ({matchingInterface?.speed || 'N/A'} {matchingInterface?.adminStatus.toLowerCase() === 'up' ? <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'green', marginLeft: '5px' }} /> : <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'orange', marginLeft: '5px' }} />})
          </div>
          <div style={{ marginBottom: '5px', textAlign: 'center' }}>
            <span htmlFor="text">
              <strong>
              {data.label}
            </strong>
          </span>
          </div>
        </div>
      </div>
        {isHovered && matchingInterface?.memberPorts && (
          <div className="mt-2" style={{position:'absolute',top:'-5px',left:'-120px',background:'#f2f2f2',padding:'10px'}}>
            <strong>Member Ports:</strong>
            <ul className="list-unstyled">
              {matchingInterface.memberPorts.map((port, index) => (
                <li key={index}>{port}</li>
              ))}
            </ul>
          </div>
        )}
     
      <Handle
        type="source"
        position={sourcePosition}
        isConnectable={!connected && isConnectable}
      />

    </>
  );
}

export default memo(ExistingPortchannel);