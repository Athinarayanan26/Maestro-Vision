import React, { memo, useState, useEffect } from 'react';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId, useConnection , getIncomers, getOutgoers } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { useSelector } from 'react-redux';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/port.svg';
function DraggedEthernet({ data, targetPosition = Position.Left, sourcePosition = Position.Right, onDeleteNode }) {
  const connection = useConnection();
  console.group();
  console.log('From Node:', connection.fromNode);
  console.log('In Progress:', connection.inProgress);
  console.log('Is Valid:', connection.isValid);
  console.log('To Node:', connection.toNode);
  console.groupEnd();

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
    };

    checkConnections();
  }, [nodeId, allNodes, allEdges]);

  const handleDelete = (event) => {
    event.stopPropagation();
    setDeleteNode(nodeId);
  };

  return (
    <>

      <Handle type="target" position={targetPosition} isConnectable={isConnectable} style={{ opacity: 2,marginTop:'56px' }} />
      <Handle type="source" position={sourcePosition} isConnectable={isConnectable} style={{ opacity: 2,marginTop:'56px'}} />
      <Card className={`h-100 w-100 rounded-2 p-2`}>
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
            <span htmlFor="text"><strong>{data.label}</strong></span> 
            {/* ({matchingInterface?.alias || 'N/A'}) */}
            
                        {matchingInterface?.operationStatus.toLowerCase() === 'up' ?  <InterfaceSVG className='existingethernet' /> : <InterfaceSVG className='existingethernet' />}

          </div>
          <div className="col d-flex align-items-center flex-column justify-content-between" style={{ padding: '57px 0px 0px 0px' }}>
            {/* {matchingInterface?.operationStatus === 'down' ? (
              <i className='ri-arrow-down-s-fill fs-1 text-danger' />
            ) : matchingInterface?.operationStatus === 'up' ? (
              <i className='ri-arrow-up-s-fill fs-1 text-success' />
            ) : null} */}
            {/* <CgArrowLongRightL /> */}
            <div className="">
                    <p className='interfacespeedclass'>{matchingInterface?.speed || 'N/A'} {matchingInterface?.operationStatus.toLowerCase() === 'up' ?  <span className='dotgreen'/> : <span className='dotorange'/>}</p>
          </div>
          </div>
        </div>
      </Card>
    </>
  );
}

export default memo(DraggedEthernet);
