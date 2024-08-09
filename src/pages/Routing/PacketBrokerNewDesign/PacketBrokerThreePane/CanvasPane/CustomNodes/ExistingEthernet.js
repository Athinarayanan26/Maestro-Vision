import React, { useState, useEffect , memo} from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { getDeviceStatsInfoAction } from '../../../../../../store/actions';
import { useAdvancedPacketBroker } from '../../Context/Context';
import { TbMobiledata } from "react-icons/tb";
import { useReactFlow } from '@xyflow/react';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useStore } from '@xyflow/react';
import { FaServer } from "react-icons/fa";
import { CgArrowLongRightL } from "react-icons/cg";
import { ReactComponent as PortUpSVG } from '../../../../../../assets/images/packetbroker/port-green2.svg';
import { ReactComponent as PortDownSVG } from '../../../../../../assets/images/packetbroker/port-red2.svg';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/interfaces.svg';
import { ReactComponent as SFPSVG } from '../../../../../../assets/images/packetbroker/sfp.svg';
export function ExistingEthernet({ data, isConnectable, targetPosition = Position.Left, sourcePosition = Position.Right }) {
  const {  EditMap } = useAdvancedPacketBroker();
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
            {matchingInterface?.operationStatus.toLowerCase() === 'up' ?  <PortUpSVG className='existingethernet' /> : <PortDownSVG className='existingethernet' />}

          </div>
          <div className="col d-flex align-items-center flex-column justify-content-between" style={{ padding: '0 2px' }}>
                    <p className='interfacespeedclass'>{matchingInterface?.speed || 'N/A'}</p>
          </div>
         
        </div>
      </Card>
    </>
  );
}

export default memo(ExistingEthernet);