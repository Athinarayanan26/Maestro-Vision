import React, { memo} from 'react';
import { useSelector } from 'react-redux';
import { useAdvancedPacketBroker } from '../../Context/Context';
import '../../styles/reactflow.css';
import { Handle, Position, useNodeId } from '@xyflow/react';
import { Card } from 'reactstrap';
import { useStore } from '@xyflow/react';
import { ReactComponent as InterfaceSVG } from '../../../../../../assets/images/packetbroker/port.svg';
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
        style={{right: "8%"}}
      />
      <Card className={`border ${isSelected ? 'border-success' : 'border'} h-100 w-100 rounded-2 p-2`}>
        <div className="row">

          <div className="col d-flex align-items-center" >
            <span htmlFor="text"><strong>{data.label}</strong></span> 
            {/* ({matchingInterface?.alias || 'N/A'}) */}
            
                        {matchingInterface?.operationStatus.toLowerCase() === 'up' ?  <InterfaceSVG className='existingethernet' /> : <InterfaceSVG className='existingethernet' />}

          </div>
          <div className="">
                    <p className='interfacespeedclass'>{matchingInterface?.speed || 'N/A'} {matchingInterface?.operationStatus.toLowerCase() === 'up' ?  <span className='dotgreen'/> : <span className='dotorange'/>}</p>
          </div>
          {/* {isAdmin && (
          // <button
          // className='deletefilterconfig'
          // onClick={handleDeleteFilter}><i  
          //     className="ri-delete-bin-6-line"
          //   />
          // </button>      
          <nav className="nav deletefilterconfig">
          <ul className="nav__menu">
            <li
              className="nav__menu-item "
            >
              <a style={{marginLeft: '75px'}}><i class="ri-more-2-fill optionIcon"></i></a>
              <ul className="nav__submenu">
                <li className="nav__submenu-item ">
                  <a><i class="ri-delete-bin-5-fill"></i> Delete</a> 
                </li>
              </ul>
            </li>
          </ul>
        </nav>          
        )} */}
        </div>
      </Card>
    </>
  );
}

export default memo(ExistingEthernet);