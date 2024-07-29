import React, { memo, useState, useEffect } from 'react';
import '../styles/reactflow.css';
import { Handle, Position, useNodeId, getIncomers, getOutgoers, NodeToolbar } from '@xyflow/react';
import { Card, Button } from 'reactstrap';
import { FaRegTrashAlt } from "react-icons/fa";
import { useAdvancedPacketBroker } from '../../Context/Context';
import { useSelector } from 'react-redux';
import { CgArrowLongRightL } from "react-icons/cg";
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/interfaces.svg';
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

      <Handle type="target" position={targetPosition} isConnectable={isConnectable} style={{ opacity: 2 }} />
      <Handle type="source" position={sourcePosition} isConnectable={isConnectable} style={{ opacity: 2}} />
      <Card className={`border border h-100 w-100 rounded-2 p-2`}>
        <Button
          className=" d-flex justify-content-center align-items-center position-absolute top-10 start-5 translate-middle "
          style={{  color: 'red', cursor: 'pointer'}}
          onClick={handleDelete}

        >
          <i
            className="ri-delete-bin-6-line"
          />

        </Button>
        <div className="row">

          <div className="col d-flex align-items-center" >
            <span htmlFor="text"><strong>{data.label}</strong> ({matchingInterface?.alias || 'N/A'})</span>
            <InterfaceSVG style={{ height: '70px', width: '90px', marginLeft: "-10px", marginRight: "-30px" }} />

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

export default memo(DraggedPortchannel);
