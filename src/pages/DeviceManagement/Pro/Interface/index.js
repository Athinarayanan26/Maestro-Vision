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
import {  GET_INTERFACE_STATUS , GET_INTERFACE_INTFCONFIG } from "../../../../helpers/url_helper";
import axios from "axios";
import ReactApexChart from "react-apexcharts";


const Interface = (props) => {
  document.title = "MV-NMS | Overview";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" }); 
  const [piuInterfaceData, setPiuInterfaceData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deviceID, setDeviceID] = useState(deviceIpAddress);
  const [searchTerm, setSearchTerm] = useState('');
  const [tooltipContent, setTooltipContent] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);
  const [interfaceStatusData, setInterfaceStatusData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [interfaceConfigData, setInterfaceConfigData] = useState({});



   const deviceVersion = "OCTEONTX"


   useEffect(() => {
    const fetchInterfaceConfig = async () => {
      setIsLoading(true);
      try {
        const requestBody = {
          deviceId: deviceIpAddress
        };
  
        const response = await axios.post(GET_INTERFACE_INTFCONFIG, requestBody);
        if (response) {
          setInterfaceConfigData(response);
        }
      } catch (error) {
        console.error('Error fetching interface config:', error);
        toast.error('Failed to fetch interface configuration');
      } finally {
        setIsLoading(false);
      }
    };
  
    if (deviceIpAddress) {
      fetchInterfaceConfig();
    }
  }, [deviceIpAddress]);
  

   useEffect(() => {
    const fetchInterfaceData = async () => {
      setIsLoading(true);
      try {
        const requestBody = {
          deviceId: deviceIpAddress
        };
  
        const response = await axios.post(GET_INTERFACE_STATUS, requestBody);
  
        if (response) {
          setInterfaceStatusData(response);
        }
      } catch (error) {
        console.error('Error fetching interface data:', error);
        toast.error('Failed to fetch interface data');
      } finally {
        setIsLoading(false);
      }
    };
  
    if (deviceIpAddress) {
      fetchInterfaceData();
    }
  }, [deviceIpAddress, showModal]);

  
  
  

  //redux data
  const interfaceDataSet = useSelector(
    (state) => state.AdvancedPP_reducer?.pro_getinterfaceconfig
  );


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





  

const speeds = Object.values(interfaceConfigData?.["Interface Id"] || {}).map(interfaceItem => {
  const speed = interfaceItem?.Speed;
  if (speed && speed !== "Unknown") {
    const speedNum = parseInt(speed);
    if (speedNum >= 10000) {
      return `${speedNum/10000}G`;
    }
    return `${speedNum}G`;
  }
  return "Unknown";  // Keep Unknown values
});

// Update the speedCounts to include Unknown
const speedCounts = speeds.reduce((acc, speed) => {
  acc[speed] = (acc[speed] || 0) + 1;  // Count all speeds including Unknown
  return acc;
}, {});

const calculateAdminStatus = () => {
  const interfaces = Object.values(interfaceStatusData?.["Interface Id"] || {});
  return interfaces.reduce((acc, curr) => {
    // Check if Admin Status is "1" (string) or 1 (number)
    if (curr?.["Admin Status"] === "1" || curr?.["Admin Status"] === 1) {
      acc.activeCount++;
    } else {
      acc.inactiveCount++;
    }
    return acc;
  }, { activeCount: 0, inactiveCount: 0 });
};

// Use the new calculation in your component
const { activeCount, inactiveCount } = calculateAdminStatus();

  useEffect(() => {
    dispatch(getInterfacesConfigData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);


  const NoInterface =
    !interfaceStatus ||
    interfaceStatus.length === 0;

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

      // const renderPortLayout = () => {
      //   // Split all interfaces into chunks of 4 for the groups

      //   const filteredInterfaces = interfaceStatus.filter(port => 
      //       port.name.toLowerCase().includes(searchTerm.toLowerCase())
      //     );

      //     if (!filteredInterfaces || filteredInterfaces.length === 0) {
      //       return (
      //         <div className="text-center p-5" style={{ width: '100%' }}>
               
      //               <div className="d-flex flex-column align-items-center">
      //              <NoDataFound/>
      //               </div>
           
      //         </div>
      //       );
      //     }
          
      //   const createGroups = (interfaces) => {
      //     const groups = [];
      //     for (let i = 0; i < interfaces.length; i += 4) {
      //       groups.push(interfaces.slice(i, Math.min(i + 4, interfaces.length)));
      //     }
      //     return groups;
      //   };
      
      //   const allGroups = createGroups(filteredInterfaces);
      //   const rows = {
      //     row1: allGroups.slice(0, 4),
      //     row2: allGroups.slice(4, 8),
      //     row3: allGroups.slice(8, 12),
      //     row4: allGroups.slice(12, 16)
      //   };
      
      //   return (
      //     <div style={{ 
      //       display: 'flex', 
      //       flexDirection: 'column', 
      //       gap: '20px',
      //       marginBottom: '40px', // Add bottom margin
      //       paddingLeft: '25px' // Add left padding
      //     }}>
      //       {/* Top Half */}
      //       <div style={{ 
      //         display: 'flex', 
      //         flexDirection: 'column', 
      //         alignItems: 'flex-start' // Align items to the left
      //       }}>
      //         {/* Row 1 */}
      //         <div style={{ 
      //           display: 'flex', 
      //           gap: '40px', 
      //           justifyContent: 'flex-start' // Align to the left
      //         }}>
      //           {rows.row1.map((group, groupIndex) => (
      //             <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
      //               {group.map(port => renderPort(port, true))}
      //             </div>
      //           ))}
      //         </div>
      //         {/* Row 2 */}
      //         <div style={{ 
      //           display: 'flex', 
      //           gap: '40px', 
      //           justifyContent: 'flex-start' // Align to the left
      //         }}>
      //           {rows.row2.map((group, groupIndex) => (
      //             <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
      //               {group.map(port => renderPort(port, false))}
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      
      //       {/* Bottom Half */}
      //       <div style={{ 
      //         display: 'flex', 
      //         flexDirection: 'column', 
      //         alignItems: 'flex-start' // Align items to the left
      //       }}>
      //         {/* Row 3 */}
      //         <div style={{ 
      //           display: 'flex', 
      //           gap: '40px', 
      //           justifyContent: 'flex-start' // Align to the left
      //         }}>
      //           {rows.row3.map((group, groupIndex) => (
      //             <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
      //               {group.map(port => renderPort(port, true))}
      //             </div>
      //           ))}
      //         </div>
      //         {/* Row 4 */}
      //         <div style={{ 
      //           display: 'flex', 
      //           gap: '40px', 
      //           justifyContent: 'flex-start' // Align to the left
      //         }}>
      //           {rows.row4.map((group, groupIndex) => (
      //             <div key={groupIndex} style={{ display: 'flex', gap: '0px' }}>
      //               {group.map(port => renderPort(port, false))}
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      //     </div>
      //   );
      // };

      const renderPortLayout = () => {
        if (!interfaceConfigData?.["Interface Id"]) {
          return (
            <div className="text-center p-5" style={{ width: '100%' }}>
              <div className="d-flex flex-column align-items-center">
                <NoDataFound/>
              </div>
            </div>
          );
        }
      
        // Convert interface data to array and filter based on search
        const interfaces = Object.entries(interfaceConfigData["Interface Id"])
          .map(([name, details]) => ({
            name,
            ...details,
            isHighSpeed: details.Speed === 100000
          }))
          .filter(port => port.name.toLowerCase().includes(searchTerm.toLowerCase()));
      
        // Separate normal ports and high-speed ports
        const normalPorts = interfaces.filter(port => !port.isHighSpeed);
        const highSpeedPorts = interfaces.filter(port => port.isHighSpeed);
      
        // Create rows for normal ports (6 ports per row)
        const row1 = normalPorts.slice(0, 6);
        const row2 = normalPorts.slice(6, 12);
      
        return (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '20px',
            marginBottom: '40px',
            paddingLeft: '25px'
          }}>
            {/* Top row - 6 normal ports + high speed ports */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '40px'
            }}>
              <div style={{ display: 'flex', gap: '0px' }}>
                {row1.map(port => renderPort(port, true))}
              </div>
              {highSpeedPorts.slice(0, 1).map(port => (
                <div key={port.name} style={{ marginLeft: '40px' }}>
                  {renderPort(port, true)}
                </div>
              ))}
            </div>
      
            {/* Bottom row - 6 normal ports + remaining high speed ports */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '40px'
            }}>
              <div style={{ display: 'flex', gap: '0px' }}>
                {row2.map(port => renderPort(port, false))}
              </div>
              {highSpeedPorts.slice(1, 2).map(port => (
                <div key={port.name} style={{ marginLeft: '40px' }}>
                  {renderPort(port, false)}
                </div>
              ))}
            </div>
          </div>
        );
      };

     

      const renderPort = (port, isTopRow) => {
        // Get interface status and log raw data
        const interfaceStatus = interfaceStatusData?.["Interface Id"]?.[port.name];
      
        // Parse admin and link status
        const adminStatus = interfaceStatus?.["Admin Status"] === "1" || interfaceStatus?.["Admin Status"] === 1;
        const linkStatus = interfaceStatus?.["Link Status"]?.toLowerCase() === "up";
        const speed = interfaceStatus?.Speed;
      
      
      
        const getPortImage = () => {
        
      
          if (adminStatus === false) {
            return PortDOWN;
          }
          
          if (linkStatus) {
            return PortUP;
          }
          
          return PortRED;
        };
      
        const portImage = getPortImage();
   
      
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
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    {port.name}
                    {speed && speed !== "Unknown" && (
                      <span style={{
                        backgroundColor: "#737373",
                        color: "#fafafa",
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 'bold',
                      }}>
                        {speed}
                      </span>
                    )}
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '16px'
                  }}>
                    <StatusLED status={adminStatus ? "Up" : "Down"} label="Admin" />
                    <StatusLED status={linkStatus ? "Up" : "Down"} label="Link" />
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
            <div className="d-flex flex-column justify-content-between">
              {isTopRow && (
                <div className="text-center" style={{color:'initial',fontSize:'10px'}}>
                  <p className="mb-0">
                    {port?.name}&nbsp;
                  </p>
                </div>
              )}
              <img
                src={portImage}
                width={45}
                height={45}
                alt={`Port ${adminStatus ? (linkStatus ? "Up" : "Link Down") : "Admin Down"}`}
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
                          <i className="ri-information-line" id="hardwareDistribution"></i>
                        </span>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <ReactApexChart
                        options={{
                          chart: {
                            height: 250,
                            type: 'pie',
                            toolbar: {
                              show: false
                            }
                          },
                          labels: ['Up', 'Down'],
                          colors: ['#00E396', '#FF4560'],
                          legend: {
                            position: 'top',
                            horizontalAlign: 'right',
                            fontSize: '14px',
                            markers: {
                              width: 12,
                              height: 12,
                              radius: 6
                            }
                          },
                          dataLabels: {
                            enabled: false,
                          },
                          stroke: {
                            width: 0
                          },
                          tooltip: {
                            y: {
                              formatter: function(value) {
                                return value
                              }
                            }
                          }
                        }}
                        series={[activeCount, inactiveCount]}
                        type="pie"
                        height={250}
                      />
                    </CardBody>
                    <UncontrolledTooltip
                      placement="bottom"
                      target="hardwareDistribution"
                      innerClassName="tooltip-style"
                    >
                      Interface Admin Status Distribution
                    </UncontrolledTooltip>
                  </Card>
                </Col>
              
                <Col lg={6}>
                  <Card className="border border-3 rounded-3">
                    <CardHeader>
                      <div className="d-flex justify-content-between">
                        <span className="card-title mb-0">
                          Speed Distribution{" "}
                          <i className="ri-information-line" id="speedDistribution"></i>
                        </span>
                      </div>
                    </CardHeader>
                    <CardBody>
                      <ReactApexChart
                        options={{
                          chart: {
                            height: 250,
                            type: 'pie',
                            toolbar: {
                              show: false
                            }
                          },
                          labels: Object.keys(speedCounts),
                          colors: ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'],
                          legend: {
                            position: 'top',
                            horizontalAlign: 'right',
                            fontSize: '14px',
                            markers: {
                              width: 12,
                              height: 12,
                              radius: 6
                            }
                          },
                          dataLabels: {
                            enabled: false,
                          },
                          stroke: {
                            width: 0
                          },
                          tooltip: {
                            y: {
                              formatter: function(value) {
                                return value
                              }
                            }
                          }
                        }}
                        series={Object.values(speedCounts)}
                        type="pie"
                        height={250}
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
            deviceID={deviceID}          />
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
