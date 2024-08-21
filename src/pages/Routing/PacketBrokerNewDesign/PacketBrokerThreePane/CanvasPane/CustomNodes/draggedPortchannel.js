import React, { memo, useState, useEffect } from 'react';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId, getIncomers, getOutgoers } from '@xyflow/react';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { useSelector } from 'react-redux';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/port.svg';
function DraggedPortchannel({ data, targetPosition = Position.Left, sourcePosition = Position.Right, nodes, edges }) {
  const { allEdges, allNodes, setDeleteNode, EditMap } = useAdvancedPacketBroker();
  const portChannelData = useSelector((state) => state?.Interface_reducer?.interfaceData?.portChannelDTOList);
  const [isHovered, setIsHovered] = useState(false);
  const matchingInterface = portChannelData?.find(portchannel => portchannel.name === data.label);
  const nodeId = useNodeId();
  const [isConnectable, setIsConnectable] = useState(true);
  const isSelected = EditMap?.mapId === data?.mapData?.mapId;
  useEffect(() => {
    const checkConnections = () => {
      if (!allNodes || !allEdges) {
        console.warn('Nodes or edges are undefined');
        return;
      }
      const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
      const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
      setIsConnectable(incomers.length < 1 && outgoers.length < 1);
    };
    checkConnections();
  }, [nodeId, allNodes, allEdges]);
  const handleDelete = (event) => {
    event.stopPropagation();
    setDeleteNode(nodeId);
  };
  return (
    <>
      <Handle type="target" position={targetPosition} isConnectable={isConnectable} />
      <button
        className='deletefilterconfig'
        onClick={handleDelete}><i
          className="ri-delete-bin-6-line"
        />
      </button>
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
      <Handle type="source" position={sourcePosition} isConnectable={isConnectable} />
      {isHovered && matchingInterface?.memberPorts && (
        <div className="mt-1">
          <strong>Member Ports:</strong>
          <ul className="list-unstyled">
            {matchingInterface.memberPorts.map((port, index) => (
              <li key={index}>{port}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default memo(DraggedPortchannel);
