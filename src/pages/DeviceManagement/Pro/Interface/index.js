import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { getInterfacesConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { Modals } from "../../../Layer/XConnect/Modal";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import PortRED from "../../../../assets/images/device/image (7).png";

import PortUP from "../../../../assets/images/device/image (8).png";
import PortDOWN from "../../../../assets/images/device/image (9).png";
import QSPF from "../../../../assets/images/device/qspf.png";
import { useParams } from "react-router-dom";
import { SimplePie } from "../../../Charts/PieCharts";
import { toast } from 'react-toastify';
import { AiOutlineConsoleSql } from "react-icons/ai";
import HistoricalGraph from "./interfaceTrafficChartPro";
import NoDataFound from "../NoData";


const Interface = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "MV-NMS"
      : "DPB-NMS" + " | Interface";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  //const deviceVersion = useParams().osVersion;
  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" }); 
  const [interfaceData, setInterfaceData] = useState([]);
  const [interfaceDataSearch, setInterfaceDataSearch] = useState([]);
  const [piuInterfaceData, setPiuInterfaceData] = useState([]);
  const [portChannelData, setportChannelData] = useState([]);
  const [portchannelSearch, setPortchannelDataSearch] = useState([]);
  const [rightColumn, setRightColumn] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({});
  const [deviceID, setDeviceID] = useState(deviceIpAddress);
  const [showDeviceSelection, setShowDeviceSelection] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [tooltipContent, setTooltipContent] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);

   const deviceVersion = "OCTEONTX"

  //redux data
  const interfaceDataSet = useSelector(
    (state) => state.AdvancedPP_reducer?.pro_getinterfaceconfig
  );
  const interfacephy = {
    "Interface Id": {
        "IG48": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG49": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG46": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG47": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG51": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG52": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG50": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG11": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG55": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG12": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG56": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG53": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG10": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG54": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG37": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG38": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG35": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG36": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG39": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG40": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG41": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG44": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG45": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG42": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG43": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG26": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG27": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG24": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG25": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG28": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG29": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG1": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG3": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG2": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG5": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG4": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG7": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG30": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG6": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG9": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG8": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG33": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG34": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG31": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG32": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG15": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG59": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG16": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG13": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": 9194
            },
            "Port Type": "panel port"
        },
        "IG57": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG14": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG58": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG19": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG17": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": 9194
            },
            "Port Type": "panel port"
        },
        "IG18": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG62": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG63": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG60": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG61": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG22": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG23": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG20": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG64": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG21": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        }
    }
}  

  const upCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "up"
  )?.length;

  const downCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "down"
  )?.length;

  //(getInterfacesConfigData !== undefined && getInterfacesConfigData.length >= 0)
  const interfaceDataAdvance = (interfaceDataSet !== undefined || interfaceDataSet.length >= 0)? interfaceDataSet["Interface Id"] : [];
    
  // Initialize counters

  // Iterate over the interfaces and count Admin Status
  var total_interface  = 0
  if(interfaceDataAdvance != undefined){
    total_interface = Object.values(interfaceDataAdvance).length
  }
  const { activeCount, inactiveCount } = Object.values(( interfaceDataAdvance!= undefined ?  interfaceDataAdvance : [])).reduce((acc, curr, index) => {
    if (curr["Admin Status"] === 1) {
        acc.activeCount++;
    } else {
        acc.inactiveCount++;
    }
      return acc;
    
}, { activeCount: 0, inactiveCount: 0 });


const interfaceStatus = Object.entries( interfaceDataAdvance!= undefined ?  interfaceDataAdvance : [{}]).map(([name, details]) => ({
  name,
  alias:details["Alias"],
  adminStatus: details["Admin Status"],
  Deduplication_Enable:details["Deduplication Enable"],
  Ignore_L5_Node:details["Ignore L5 Node"],
  Interface_Type:details["Interface Type"],
  Vid_Traf_Identification_Enable:parseInt(details["Vid Traf Identification Enable"]),
  mac:details["mac"],
  ipv4_addr:details["ipv4_addr"],
  ipv6_addr:details["ipv6_addr"],
  ipv4_gateway:details["ipv4_gateway"],
  ipv6_gateway:details["ipv6_gateway"],
  ipaddr_mask:details["ipaddr_mask"],
  arp_send_flag:details["arp_send_flag"],
  neighbor_discover_flag:details["neighbor_discover_flag"],
  port_id:details["port_id"],
  Deduplication_Config:details["Deduplication Config"],
  Acl_Rule_Group:details?.["Ingress Config"]?.["Acl Rule Group"] || null,
  Decode_Vxlan_Port:details?.["Ingress Config"]?.["Decode Vxlan Port"] || null,
  Default_Action_ID:details?.["Ingress Config"]?.["Default Action ID"] || null,
  Tuple_Mode:details?.["Ingress Config"]?.["Tuple Mode"] || null,
  Vlan_Access_List:details?.["Ingress Config"]?.["Vlan Access List"] || null,
  Rule_Group:details?.["Ingress Config"]?.["Rule Group"] || null,
  Rule_To_Action:details?.["Ingress Config"]?.["Rule To Action"] || null,
  Accept_No_Vlan:details["Ingress Config"]?.["Accept No Vlan"] || null,
  Ip_Reass_Cosourcing_Drop:details?.["IP Reass Config"]?.["Ip Reass Cosourcing Drop"] || null,
  Ip_Reass_Output_Enable:details?.["IP Reass Config"]?.["Ip Reass Output Enable"] || null,
  Ip_Reass_Layers:details?.["IP Reass Config"]?.["Ip Reass Layers"] || null,
  Listen_Port:details?.["Tcp Encap Config"]?.["Listen Port"] || null,
  Passthrough_Intf:details?.["Tcp Encap Config"]?.["Passthrough Intf"] || null,
  Passthrough_Server_Id:details?.["Tcp Encap Config"]?.["Passthrough Server Id"] || null,
  Server_On:details?.["Tcp Encap Config"]?.["Server On"] || null,
  Inner_Enable:details?.["Tcp Reass Config"]?.["Inner Enable"] || null,
  Outer_Enable:details?.["Tcp Reass Config"]?.["Outer Enable"] || null,
  Mac_Addrress:details?.["Tcpip Stack Config"]?.["Mac Addrress"] || null,
  Server_Ip_List:details?.["Tcpip Stack Config"]?.["Server Ip List"] || null,
  Tcpip_Stack_On:details?.["Tcpip Stack Config"]?.["Tcpip Stack On"] || null,
  Add_Vlan_Id:details?.["Egress Config"]?.["Add Vlan Id"] || null

}));



  const speeds2 = Object.values(interfacephy["Interface Id"]).map(interfacephy => interfacephy["Port Info"]["Speed"] != "Unknown" ? (interfacephy["Port Info"]["Speed"]/1000)+"G" : "Unknown");
  const linkstatus = Object.values(interfacephy["Interface Id"]).map(interfacephy =>  interfacephy["Port Info"]["link_status"]) ;

  

  const speedCounts2 = speeds2?.reduce((acc, speed) => {
    acc[speed] = (acc[speed] || 0) + 1;
    return acc;
  }, {});

  

  const speeds = interfaceDataSet?.interfaceList?.map((interfaces) =>
    interfaces?.speed?.toLowerCase()
  );



  useEffect(() => {
    dispatch(getInterfacesConfigData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);


  const [interfaceNodes, ups, downs] = [
    interfaceDataSet?.interfaceList?.length + interfaceDataSet?.piuList?.length,
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "up"
    ),
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "down"
    ),
  ];


const searchByDeviceId = (val) => {
    setSearchTerm(val);
  };

  const NoInterface =
    !interfaceStatus ||
    interfaceStatus.length === 0;

    // New helper function added at component level
    const splitInterfaces = (interfaces) => {
        const totalInterfaces = interfaces?.length || 0;
        const midPoint = Math.ceil(totalInterfaces / 2);
        return {
          firstHalf: interfaces?.slice(0, midPoint) || [],
          secondHalf: interfaces?.slice(midPoint) || []
        };
      };

      const StatusLED = ({ status, label }) => {
        const isUp = status?.toLowerCase() === 'up';
        return (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: '4px'
          }}>
            <div style={{ 
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: isUp ? '#22c55e' : '#ef4444',
              boxShadow: `0 0 4px ${isUp ? '#22c55e80' : '#ef444480'}`,
              border: `1px solid ${isUp ? '#16a34a' : '#dc2626'}`,
              flexShrink: 0
            }}></div>
            <span style={{ fontSize: '11px', lineHeight: '1' }}>{label}</span>
          </div>
        );
      };
    
      // Add this CustomTooltip component
      const CustomTooltip = ({ content, position }) => {
        if (!position) return null;
        
        return (
          <div style={{
            position: 'fixed',
            left: position.x + 'px',
            top: (position.y - 10) + 'px',
            transform: 'translate(-50%, -100%)',
            background: '#d9d9d9',
            color: '#000000',
            padding: '8px 12px',
            borderRadius: '6px',
            fontSize: '12px',
            zIndex: 9999,
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            maxWidth: '180px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)'
          }}>
            {content}
          </div>
        );
      };

      const renderPortLayout = () => {
        // Split all interfaces into chunks of 4 for the groups

        const filteredInterfaces = interfaceStatus.filter(port => 
            port.name.toLowerCase().includes(searchTerm.toLowerCase())
          );

          if (!filteredInterfaces || filteredInterfaces.length === 0) {
            return (
              <div className="text-center p-5" style={{ width: '100%' }}>
               
                    <div className="d-flex flex-column align-items-center">
                   <NoDataFound/>
                    </div>
           
              </div>
            );
          }
          
        const createGroups = (interfaces) => {
          const groups = [];
          for (let i = 0; i < interfaces.length; i += 4) {
            groups.push(interfaces.slice(i, Math.min(i + 4, interfaces.length)));
          }
          return groups;
        };
      
        const allGroups = createGroups(filteredInterfaces);
        const rows = {
          row1: allGroups.slice(0, 4),
          row2: allGroups.slice(4, 8),
          row3: allGroups.slice(8, 12),
          row4: allGroups.slice(12, 16)
        };
      
        return (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '20px',
            marginBottom: '40px', // Add bottom margin
            paddingLeft: '25px' // Add left padding
          }}>
            {/* Top Half */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'flex-start' // Align items to the left
            }}>
              {/* Row 1 */}
              <div style={{ 
                display: 'flex', 
                gap: '40px', 
                justifyContent: 'flex-start' // Align to the left
              }}>
                {rows.row1.map((group, groupIndex) => (
                  <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
                    {group.map(port => renderPort(port, true))}
                  </div>
                ))}
              </div>
              {/* Row 2 */}
              <div style={{ 
                display: 'flex', 
                gap: '40px', 
                justifyContent: 'flex-start' // Align to the left
              }}>
                {rows.row2.map((group, groupIndex) => (
                  <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
                    {group.map(port => renderPort(port, false))}
                  </div>
                ))}
              </div>
            </div>
      
            {/* Bottom Half */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'flex-start' // Align items to the left
            }}>
              {/* Row 3 */}
              <div style={{ 
                display: 'flex', 
                gap: '40px', 
                justifyContent: 'flex-start' // Align to the left
              }}>
                {rows.row3.map((group, groupIndex) => (
                  <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
                    {group.map(port => renderPort(port, true))}
                  </div>
                ))}
              </div>
              {/* Row 4 */}
              <div style={{ 
                display: 'flex', 
                gap: '40px', 
                justifyContent: 'flex-start' // Align to the left
              }}>
                {rows.row4.map((group, groupIndex) => (
                  <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
                    {group.map(port => renderPort(port, false))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      };
      const renderPort = (port, isTopRow) => {
        return (
          <div
            key={port.name}
            onClick={() => {
              dispatch(getInterfacesConfigData(deviceIpAddress));
              setGoldstoneModalProps(port);
              setModalProps({ section: deviceVersion });
              setDeviceID(deviceIpAddress);
              setShowModal(true);
            }}
            style={{
              cursor: 'pointer',
              width: '45px'
            }}
            onMouseEnter={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setTooltipContent(
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    gap: '2px'
                  }}>
                    <div style={{ 
                      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      paddingBottom: '4px',
                      marginBottom: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {port.name} &nbsp;&nbsp;
                      {/* <span style={{
                        backgroundColor: "#737373",
                        color: "#fafafa",
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 'bold',
                      }}>
                        {port.Interface_Type}
                      </span> */}
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center',
                    //   justifyContent: 'center',
                      gap: '16px'
                    }}>
                      <StatusLED status={port.adminStatus ? "Up" : "Down"} label="Admin" />
                    </div>
                  </div>
                );
                setTooltipPosition({
                  x: rect.left + (rect.width / 2),
                  y: rect.top
                });
              }}
              onMouseLeave={() => {
                setTooltipContent(null);
                setTooltipPosition(null);
              }}
          >
            <div className="d-flex flex-column  justify-content-between">
              {isTopRow && (
                <div className="text-center" style={{color:'initial',fontSize:'10px'}}>
                  <p className="mb-0">
                    {port?.name}&nbsp;
                  </p>
                </div>
              )}
              <img
                src={port?.adminStatus?.toLowerCase() === "up" ? PortUP : PortDOWN}
                width={45}
                height={45}
                alt={`Port ${port?.adminStatus}`}
                style={isTopRow ? { transform: 'rotate(180deg)' } : {}}
              />
              {!isTopRow && (
                <div className="text-center" style={{color:'initial',fontSize:'10px'}}>
                  <p className="mb-0">
                    {port?.name}&nbsp;
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      };

  return (
    <React.Fragment>
      <div style={{marginTop:"50px"}}>
   
        {/* ) : (
          ""
        )} */}
        {/* {interfaceDataSet?.interfaceList?.length > 0 && !showDeviceSelection ? ( */}
        <>
          {deviceVersion === "goldstone" && (
            <>
              {piuInterfaceData && piuInterfaceData?.length !== 0 && (
                <div className="mb-5">
                  <h1 style={{ paddingLeft: "15px" }}>
                    <b>Transponder</b>
                  </h1>
                  {/* Other transponder content */}
                </div>
              )}
              <div
                className="d-flex flex-wrap gap-3 justify-content-around px-2"
                style={{ minWidth: "218px !important" }}
              >
                {(piuInterfaceData || []).map((piu) => {
                  return (
                    <div
                      key={piu?.name}
                      className="border border-dark rounded-3 d-flex align-items-center p-2 interfaces-list"
                      // style={{
                      //   backgroundColor: '#ffffff',
                      //   transition: 'background-color 0.3s ease',
                      //   ':hover': {
                      //     backgroundColor: 'red',
                      //   }
                      // }}
                      onClick={() => {
                        setGoldstoneModalProps(piu);
                        setModalProps({ section: deviceVersion });
                        setDeviceID(deviceIpAddress);
                        setShowModal(true);
                      }}
                    >
                      <span className="ps-2">
                        <b>{/* <h5>{piu?.name}</h5> */}</b>
                      </span>
                      <div className="d-flex align-items-center flex-column justify-content-between">
                        <img src={QSPF} width={110} height={70}  style={{cursor:"pointer"}} />
                        <div className="text-center">
                          <h5>{piu?.name}</h5>
                          {/* <p className="mb-0">&nbsp;</p> */}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <hr />
              </div>
            </>
          )}

        <div >
            {renderPortLayout()}
        </div>
        <HistoricalGraph deviceId={deviceIpAddress} />
        <div className="mb-12">
            <>
              {!NoInterface && (
                <Row>
                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Interface Admin Status{" "}
                            <i
                              class="ri-information-line"
                              id="hardwareDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <SimplePie
                          dataColors='["--vz-success", "--vz-danger"]'
                          label={["Up", "Down"]}
                          value={[activeCount, inactiveCount]}
                        />
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="hardwareDistribution"
                        innerClassName="tooltip-style"
                      >
                        Interface Status
                      </UncontrolledTooltip>
                    </Card>
                  </Col>


                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Speed Distribution{" "}
                            <i
                              class="ri-information-line"
                              id="speedDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <SimplePie
                          dataColors='["--vz-info", "--vz-success", "--vz-warning", "--vz-danger"]'
                          label={Object?.keys(speedCounts2)}
                          value={Object?.values(speedCounts2)}
                        />
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="speedDistribution"
                        innerClassName="tooltip-style"
                      >
                        Distribution of hardware speeds
                      </UncontrolledTooltip>
                    </Card>
                  </Col>
                </Row>
              )}
            </>
        </div>

          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            modalProps={modalProps}
            goldstonemodalProps={goldstonemodalProps}
            deviceID={deviceID}
            // configuringMap={configuringMap}
            // configuringRule={configuringRule}
          />
        </>
 
      </div>
      {tooltipContent && tooltipPosition && (
        <CustomTooltip 
          content={tooltipContent}
          position={tooltipPosition}
        />
      )}
    </React.Fragment>
  );
};

export default Interface;
