import React, { memo, useState, useEffect } from 'react';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId, NodeToolbar } from '@xyflow/react';
import { getIncomers, getOutgoers } from '@xyflow/react';
import { Card, Button } from 'reactstrap';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { useSelector } from 'react-redux';
import { CgArrowLongRightL } from "react-icons/cg";
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/interfaces.svg';
import { ReactComponent as SFPSVG } from '../../../../../../assets/images/packetbroker/sfp.svg';
function DraggedEthernet({ data, targetPosition = Position.Left, sourcePosition = Position.Right, onDeleteNode }) {
  const interfaceData = useSelector((state) => state?.Interface_reducer?.interfaceData?.interfaceList);
  const { allEdges, allNodes, setDeleteNode , isAdmin} = useAdvancedPacketBroker();
  const nodeId = useNodeId();
  const [isConnectable, setIsConnectable] = useState(true);
  const matchingInterface = interfaceData?.find(iface => iface?.name === data?.label);

  useEffect(() => {
    const checkConnections = () => {
      if (!allNodes || !allEdges) {
        console.warn('Nodes or edges are undefined');
        return;
      }
      const incomers = getIncomers({ id: nodeId }, allNodes, allEdges);
      const outgoers = getOutgoers({ id: nodeId }, allNodes, allEdges);
      // setIsConnectable(incomers.length < 1 && outgoers.length < 1);
    };

    checkConnections();
  }, [nodeId, allNodes, allEdges]);

  const handleDelete = (event) => {
    event.stopPropagation();
    setDeleteNode(nodeId);
  };

  return (
    <>

      <Handle type="target" position={targetPosition} isConnectable={isConnectable} style={{ opacity: 2 }} />
      <Handle type="source" position={sourcePosition} isConnectable={isConnectable} style={{ opacity: 2}} />
      <Card className={`border border h-100 w-100 rounded-2 p-2`}>
      {isAdmin && (
          <button
          className='deletefilterconfig'
           onClick={handleDelete}><i
              className="ri-delete-bin-6-line"
            />
          </button>
        )}
        <div className="row">
          <div className="col d-flex align-items-center" >
            <span htmlFor="text"><strong>{data.label}</strong> ({matchingInterface?.alias || 'N/A'})</span>
            <SFPSVG className='existingethernet' />
          </div>
          <div className="col d-flex align-items-center flex-column justify-content-between" style={{ padding: '0 2px' }}>
            {matchingInterface?.operationStatus === 'down' ? (
              <i className='ri-arrow-down-s-fill fs-1 text-danger' />
            ) : matchingInterface?.operationStatus === 'up' ? (
              <i className='ri-arrow-up-s-fill fs-1 text-success' />
            ) : null}
            <CgArrowLongRightL />
            <p className='interfacespeedclass'>{matchingInterface?.speed || 'N/A'}</p>
          </div>
        </div>
      </Card>
    </>
  );
}

export default memo(DraggedEthernet);
