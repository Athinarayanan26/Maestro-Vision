import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { useAdvancedPacketBroker } from '../../Context/Context';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useStore } from '@xyflow/react';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/port.svg';
export function ExistingEthernet({ data, isConnectable, targetPosition = Position.Left, sourcePosition = Position.Right }) {
  const { EditMap } = useAdvancedPacketBroker();
  const interfaceData = useSelector((state) => state?.Interface_reducer?.interfaceData?.interfaceList);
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
      />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ marginBottom: '5px' }}>
            <InterfaceSVG />
          </div>
          <div style={{display:'flex',alignItems:'center' , justifyContent:'center' , marginTop:'-25px'}}>
          ({matchingInterface?.speed || 'N/A'} {matchingInterface?.operationStatus.toLowerCase() === 'up' ? <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'green', marginLeft: '5px' }} /> : <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'orange', marginLeft: '5px' }} />})
          </div>
          <div style={{ marginBottom: '5px', textAlign: 'center' }}>
            <span htmlFor="text">
              <strong>
                {data.label}
              </strong>
            </span>
          </div>

        </div>
      <Handle
        type="source"
        position={sourcePosition}
        isConnectable={!connectedToTarget && isConnectable && !connectedToSource}
      />

    </>
  );
}

export default memo(ExistingEthernet);