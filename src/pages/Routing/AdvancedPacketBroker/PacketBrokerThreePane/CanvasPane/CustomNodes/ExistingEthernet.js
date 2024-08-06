import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useStore } from '@xyflow/react';
import { FaServer } from "react-icons/fa";
import { CgArrowLongRightL } from "react-icons/cg";
import { useAdvancedPacketBroker } from '../../Context/Context';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/interfaces.svg';
import { ReactComponent as SFPSVG } from '../../../../../../assets/images/packetbroker/sfp.svg';
export function ExistingEthernet({ data, isConnectable, targetPosition = Position.Left, sourcePosition = Position.Right }) {
  const { setEditMap, EditMap } = useAdvancedPacketBroker();
  const interfaceData = useSelector((state) => state?.Interface_reducer?.interfaceData?.interfaceList);
  const portChannelData = useSelector((state) => state?.Interface_reducer?.interfaceData?.portChannelDTOList);
  const nodeId = useNodeId();
  const edges = useStore((store) => store.edges);
  const connectedToSource = edges.some(edge => edge.source === nodeId);
  const connectedToTarget = edges.some(edge => edge.target === nodeId);
  const matchingInterface = interfaceData?.find(iface => iface?.name === data?.label);
  const isSelected = EditMap?.mapId === data?.mapData?.mapId;

  return (
    <>
      <Handle
        type="target"
        position={targetPosition}
        isConnectable={!connectedToSource && isConnectable && !connectedToTarget}
        style={{ opacity: 0 , left: "-3%" }}
      />
      <Handle
        type="source"
        position={sourcePosition}
        isConnectable={!connectedToTarget && isConnectable && !connectedToSource}
        style={{ opacity: 0 , right: "8%" }}
      />
      <Card className={`border ${isSelected ? 'border-success' : 'border'} h-100 w-100 rounded-2 p-2`}>
        <div className="row">

          <div className="col d-flex align-items-center" >
            <span htmlFor="text"><strong>{data.label}</strong> ({matchingInterface?.alias || 'N/A'})</span>
            <InterfaceSVG className='existingethernet' />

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

export default memo(ExistingEthernet);