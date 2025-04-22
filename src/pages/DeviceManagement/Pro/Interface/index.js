import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import ElagConfigModal from "./ElagConfigModal";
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
import { toast } from "react-toastify";
import HistoricalGraph from "./interfaceTrafficChartPro";
import NoDataFound from "../NoData";
import {
  GET_INTERFACE_STATUS,
  GET_INTERFACE_INTFCONFIG,
  GET_INTERFACE_INTFINFO,
  GET_ELAG_CONFIG,
} from "../../../../helpers/url_helper";
import axios from "axios";
import ReactApexChart from "react-apexcharts";

const Interface = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" });
  const [piuInterfaceData, setPiuInterfaceData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deviceID, setDeviceID] = useState(deviceIpAddress);
  const [searchTerm, setSearchTerm] = useState("");
  const [tooltipContent, setTooltipContent] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);
  const [interfaceStatusData, setInterfaceStatusData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [interfaceConfigData, setInterfaceConfigData] = useState({});
  const [interfaceInfoData, setInterfaceInfoData] = useState({});
  const [elagConfigData, setElagConfigData] = useState({});
  const [showElagModal, setShowElagModal] = useState(false);
  const [selectedElag, setSelectedElag] = useState(null);
  const elagRef = useRef(null);

  const deviceVersion = "OCTEONTX";

  const fetchElagConfig = async () => {
    setIsLoading(true);
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
      };

      const response = await axios.post(GET_ELAG_CONFIG, requestBody);
      if (response) {
        setElagConfigData(response);
      }
    } catch (error) {
      console.error("Error fetching ELAG config:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Call fetchElagConfig in useEffect
  useEffect(() => {
    if (deviceIpAddress) {
      fetchElagConfig();
    }
  }, [deviceIpAddress]);

  const fetchInterfaceConfig = async () => {
    setIsLoading(true);
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
      };

      const response = await axios.post(GET_INTERFACE_INTFINFO, requestBody);
      console.log("Response", response);
      if (response) {
        setInterfaceConfigData(response);
      }
    } catch (error) {
      console.error("Error fetching interface config:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (deviceIpAddress) {
      fetchInterfaceConfig();
    }
  }, [deviceIpAddress]);

  const fetchInterfaceData = async () => {
    setIsLoading(true);
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
      };

      const response = await axios.post(GET_INTERFACE_STATUS, requestBody);

      if (response) {
        setInterfaceStatusData(response);
      }
    } catch (error) {
      console.error("Error fetching interface data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (deviceIpAddress) {
      fetchInterfaceData();
    }
  }, [deviceIpAddress, showModal]);

  const fetchInterfaceInfo = async () => {
    setIsLoading(true);
    try {
      const requestBody = {
        deviceId: deviceIpAddress,
      };

      const response = await axios.post(GET_INTERFACE_INTFINFO, requestBody);

      if (response) {
        setInterfaceInfoData(response);
      }
    } catch (error) {
      console.error("Error fetching interface info:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (deviceIpAddress) {
      fetchInterfaceInfo();
    }
  }, [deviceIpAddress]);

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
  const interfaceDataAdvance =
    interfaceDataSet !== undefined || interfaceDataSet.length >= 0
      ? interfaceDataSet["Interface Id"]
      : [];

  var total_interface = 0;
  if (interfaceDataAdvance != undefined) {
    total_interface = Object.values(interfaceDataAdvance).length;
  }

  const interfaceStatus = Object.entries(
    interfaceDataAdvance != undefined ? interfaceDataAdvance : [{}]
  ).map(([name, details]) => ({
    name,
    alias: details["Alias"],
    adminStatus: details["Admin Status"],
    Deduplication_Enable: details["Deduplication Enable"],
    Ignore_L5_Node: details["Ignore L5 Node"],
    Interface_Type: details["Interface Type"],
    Vid_Traf_Identification_Enable: parseInt(
      details["Vid Traf Identification Enable"]
    ),
    mac: details["mac"],
    ipv4_addr: details["ipv4_addr"],
    ipv6_addr: details["ipv6_addr"],
    ipv4_gateway: details["ipv4_gateway"],
    ipv6_gateway: details["ipv6_gateway"],
    ipaddr_mask: details["ipaddr_mask"],
    arp_send_flag: details["arp_send_flag"],
    neighbor_discover_flag: details["neighbor_discover_flag"],
    port_id: details["port_id"],
    Deduplication_Config: details["Deduplication Config"],
    Acl_Rule_Group: details?.["Ingress Config"]?.["Acl Rule Group"] || null,
    Decode_Vxlan_Port:
      details?.["Ingress Config"]?.["Decode Vxlan Port"] || null,
    Default_Action_ID:
      details?.["Ingress Config"]?.["Default Action ID"] || null,
    Tuple_Mode: details?.["Ingress Config"]?.["Tuple Mode"] || null,
    Vlan_Access_List: details?.["Ingress Config"]?.["Vlan Access List"] || null,
    Rule_Group: details?.["Ingress Config"]?.["Rule Group"] || null,
    Rule_To_Action: details?.["Ingress Config"]?.["Rule To Action"] || null,
    Accept_No_Vlan: details["Ingress Config"]?.["Accept No Vlan"] || null,
    Ip_Reass_Cosourcing_Drop:
      details?.["IP Reass Config"]?.["Ip Reass Cosourcing Drop"] || null,
    Ip_Reass_Output_Enable:
      details?.["IP Reass Config"]?.["Ip Reass Output Enable"] || null,
    Ip_Reass_Layers: details?.["IP Reass Config"]?.["Ip Reass Layers"] || null,
    Listen_Port: details?.["Tcp Encap Config"]?.["Listen Port"] || null,
    Passthrough_Intf:
      details?.["Tcp Encap Config"]?.["Passthrough Intf"] || null,
    Passthrough_Server_Id:
      details?.["Tcp Encap Config"]?.["Passthrough Server Id"] || null,
    Server_On: details?.["Tcp Encap Config"]?.["Server On"] || null,
    Inner_Enable: details?.["Tcp Reass Config"]?.["Inner Enable"] || null,
    Outer_Enable: details?.["Tcp Reass Config"]?.["Outer Enable"] || null,
    Mac_Addrress: details?.["Tcpip Stack Config"]?.["Mac Addrress"] || null,
    Server_Ip_List: details?.["Tcpip Stack Config"]?.["Server Ip List"] || null,
    Tcpip_Stack_On: details?.["Tcpip Stack Config"]?.["Tcpip Stack On"] || null,
    Add_Vlan_Id: details?.["Egress Config"]?.["Add Vlan Id"] || null,
  }));

  const speeds = Object.values(interfaceConfigData?.["Interface Id"] || {}).map(
    (interfaceItem) => {
      const speed = interfaceItem?.Speed;
      if (speed) {
        // Convert all speeds to G
        return `${speed / 1000}G`;
      }
      return "Unknown";
    }
  );

  // Update the speedCounts calculation
  const speedCounts = speeds.reduce((acc, speed) => {
    acc[speed] = (acc[speed] || 0) + 1;
    return acc;
  }, {});

  const calculateLinkStatus = () => {
    const interfaces = Object.values(interfaceInfoData?.["Interface Id"] || {});

    const result = interfaces.reduce(
      (acc, curr) => {
        const linkStatus = curr?.["Port Info"]?.["Link Status"]?.toLowerCase();

        if (linkStatus === "up") {
          acc.upCount++;
        } else {
          acc.downCount++;
        }
        return acc;
      },
      { upCount: 0, downCount: 0 }
    );

    return result;
  };

  const refreshElagData = async () => {
    try {
      const response = await axios.post(GET_ELAG_CONFIG, {
        deviceId: deviceIpAddress,
      });
      console.log("Refreshed ELAG config data:", response); // Add log here

      if (response) {
        setElagConfigData(response);
        // Also refresh the ELAG table if needed
        if (elagRef.current) {
          elagRef.current.refreshElagData();
        }
      }
    } catch (error) {
      console.error("Error fetching ELAG config:", error);
    }
  };

  // Update ElagConfigModal to include the refresh callback
  const handleElagConfigUpdate = async () => {
    await refreshElagData();
  };

  useEffect(() => {
    if (!showElagModal) {
      // Refresh ELAG data when modal closes
      handleElagConfigUpdate();
    }
  }, [showElagModal]);

  // Destructure with the correct property names
  const { upCount: linkUpCount, downCount: linkDownCount } =
    calculateLinkStatus();
  useEffect(() => {
    dispatch(getInterfacesConfigData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);

  const NoInterface = !interfaceStatus || interfaceStatus.length === 0;

  const StatusLED = ({ status, label }) => {
    const isUp = status?.toLowerCase() === "up";
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: isUp ? "#22c55e" : "#ef4444",
            boxShadow: `0 0 4px ${isUp ? "#22c55e80" : "#ef444480"}`,
            border: `1px solid ${isUp ? "#16a34a" : "#dc2626"}`,
            flexShrink: 0,
          }}
        ></div>
        <span style={{ fontSize: "11px", lineHeight: "1" }}>{label}</span>
      </div>
    );
  };

  // Add this CustomTooltip component
  const CustomTooltip = ({ content, position }) => {
    if (!position) return null;

    return (
      <div
        style={{
          position: "fixed",
          left: position.x + "px",
          top: position.y - 10 + "px",
          transform: "translate(-50%, -100%)",
          background: "#d9d9d9",
          color: "#000000",
          padding: "8px 12px",
          borderRadius: "6px",
          fontSize: "12px",
          zIndex: 9999,
          pointerEvents: "none",
          whiteSpace: "nowrap",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          maxWidth: "180px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(8px)",
        }}
      >
        {content}
      </div>
    );
  };

  const PortLegend = ({ isOpen, toggle }) => {
    return (
      <div
        className="port-legend-popup"
        style={{
          display: isOpen ? "block" : "none",
          position: "absolute",
          right: "40px",
          top: "15px",
          background: "white",
          padding: "10px",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          zIndex: 1000,
          border: "1px solid #e2e8f0",
          width: "170px",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <img src={PortUP} width={25} height={25} alt="Port Up" />
            <span style={{ marginLeft: "10px", fontSize: "11px" }}>
              Link Status: Up
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={PortRED} width={25} height={25} alt="Port Down" />
            <span style={{ marginLeft: "10px", fontSize: "11px" }}>
              Link Status: Down
            </span>
          </div>
        </div>
      </div>
    );
  };

  // Add these state variables in your Interface component
  const [showLegend, setShowLegend] = useState(false);

  const renderPortLayout = () => {
    if (!interfaceConfigData?.["Interface Id"]) {
      return (
        <div className="text-center p-5" style={{ width: "100%" }}>
          <div className="d-flex flex-column align-items-center">
            <NoDataFound />
          </div>
        </div>
      );
    }

    // Convert interface data to array and filter based on search
    const interfaces = Object.entries(interfaceConfigData["Interface Id"])
      .map(([name, details]) => ({
        name,
        ...details,
        isHighSpeed: details.Speed === 100000,
      }))
      .filter((port) =>
        port.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const ports = [
      { name: "X1" },
      { name: "X2" },
      { name: "X3" },
      { name: "X4" },
      { name: "X5" },
      { name: "X6" },
      { name: "X7" },
      { name: "X8" },
      { name: "X9" },
      { name: "X10" },
      { name: "X11" },
      { name: "X12" },
    ];

    // Create a Set of existing port names
    const existingPortNames = new Set(ports.map((p) => p.name));

    // Separate blocks for the first 12 ports and new ports
    const newPorts = [];

    // Update existing ports and separate new ones
    ports.forEach((port) => {
      const match = interfaces.find((iface) => iface.name === port.name);
      if (match) {
        Object.assign(port, match);
      }
    });

    // Now handle new ports
    interfaces.forEach((iface) => {
      if (!existingPortNames.has(iface.name)) {
        newPorts.push({ ...iface });
      }
    });

    console.log("Updated Ports:", ports);
    console.log("New Ports:", newPorts);

    // First 12 ports for the first block
    const block1 = ports.slice(0, 12);

    // New ports for the second block
    const block2 = newPorts;

    // Function to separate odd and even ports dynamically
    const separateOddEven = (ports) => {
      const oddPorts = ports.filter((_, index) => index % 2 === 0); // Odd indices (0-based)
      const evenPorts = ports.filter((_, index) => index % 2 !== 0); // Even indices (0-based)
      return { oddPorts, evenPorts };
    };

    // Separate the first and second row ports
    const { oddPorts: firstRowOdd, evenPorts: firstRowEven } =
      separateOddEven(block1);
    const { oddPorts: secondRowOdd, evenPorts: secondRowEven } =
      separateOddEven(block2);

    // Function to render a row
    const renderRow = (ports) => {
      return (
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          {ports.map((port) => renderPort(port))}
        </div>
      );
    };

    return (
      <div style={{ position: "relative" }}>
        {/* Top right icons */}
        <div
          style={{
            position: "absolute",
            right: "50px",
            top: "-10px",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          <i
            className="ri-refresh-line"
            style={{
              fontSize: "20px",
              backgroundColor: "#f1f5f9",
              padding: "8px",
              borderRadius: "50%",
              color: "#64748b",
            }}
            onClick={(e) => {
              e.stopPropagation();
              handleRefreshAll();
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            right: "10px",
            top: "-10px",
            cursor: "pointer",
            zIndex: 1001,
          }}
        >
          <i
            className="ri-question-line"
            style={{
              fontSize: "20px",
              backgroundColor: "#f1f5f9",
              padding: "8px",
              borderRadius: "50%",
              color: "#64748b",
            }}
            onClick={(e) => {
              e.stopPropagation();
              setShowLegend(!showLegend);
            }}
          />
        </div>
        <PortLegend
          isOpen={showLegend}
          toggle={() => setShowLegend(!showLegend)}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "20px",
            marginBottom: "40px",
            paddingLeft: "25px",
          }}
        >
          {/* Left side block - First 12 ports */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              paddingLeft: "25px",
            }}
          >
            {/* First row odd ports */}
            {renderRow(firstRowOdd)}

            {/* First row even ports */}
            {renderRow(firstRowEven)}
          </div>

          {/* Right side block - New ports */}
          {block2.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                paddingLeft: "25px",
              }}
            >
              {/* New ports */}
              {renderRow(secondRowOdd)}
              {renderRow(secondRowEven)}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPort = (port, isTopRow) => {
    // Get interface status and log raw data
    const interfaceStatus = interfaceStatusData?.["Interface Id"]?.[port.name];
    const interfaceInfo = interfaceInfoData?.["Interface Id"]?.[port.name];
    // Parse admin and link status
    const adminStatus =
      interfaceStatus?.["Admin Status"] === "1" ||
      interfaceStatus?.["Admin Status"] === 1;
    const linkStatus =
      interfaceInfo?.["Port Info"]?.["Link Status"]?.toLowerCase() === "up";
    const speed = interfaceStatus?.Speed;

    const getPortImage = () => {
      return linkStatus ? PortUP : PortRED;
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
          cursor: "pointer",
          width: "45px",
        }}
        //   onMouseEnter={(e) => {
        //     const rect = e.currentTarget.getBoundingClientRect();
        //     setTooltipContent(
        //       <div style={{
        //         display: 'flex',
        //         flexDirection: 'column',
        //         gap: '2px'
        //       }}>
        //         <div style={{
        //           borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        //           paddingBottom: '4px',
        //           marginBottom: '4px',
        //           fontSize: '12px',
        //           fontWeight: 'bold',
        //           display: 'flex',
        //           alignItems: 'center',
        //           gap: '8px'
        //         }}>
        //           {port.name}
        //           {speed && (
        //   <span style={{
        //     backgroundColor: "#737373",
        //     color: "#fafafa",
        //     padding: '2px 6px',
        //     borderRadius: '4px',
        //     fontSize: '10px',
        //     fontWeight: 'bold',
        //   }}>
        //     {speed/1000}G
        //   </span>
        // )}
        //         </div>
        //         <StatusLED status={linkStatus ? "Up" : "Down"} label="Link" />

        //       </div>
        //     );
        //     setTooltipPosition({
        //       x: rect.left + (rect.width / 2),
        //       y: rect.top
        //     });
        //   }}
        //   onMouseLeave={() => {
        //     setTooltipContent(null);
        //     setTooltipPosition(null);
        //   }}
      >
        <div className="d-flex flex-column justify-content-between">
          {isTopRow && (
            <div
              className="text-center"
              style={{ color: "initial", fontSize: "10px" }}
            >
              <p className="mb-0">{port?.name}&nbsp;</p>
            </div>
          )}
          <img
            src={portImage}
            width={45}
            height={45}
            alt={`Port ${
              adminStatus ? (linkStatus ? "Up" : "Link Down") : "Admin Down"
            }`}
            style={isTopRow ? { transform: "rotate(180deg)" } : {}}
          />
          {!isTopRow && (
            <div
              className="text-center"
              style={{ color: "initial", fontSize: "10px" }}
            >
              <p className="mb-0">{port?.name}&nbsp;</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showLegend &&
        !event.target.closest(".port-legend-popup") &&
        !event.target.closest(".ri-question-line")
      ) {
        setShowLegend(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showLegend]);

  const renderElagPorts = () => {
    if (!elagConfigData?.interfaceId) {
      return null;
    }

    // Convert the object into an array and sort by ELAG ID
    const elagPorts = Object.entries(elagConfigData.interfaceId)
      .map(([id, config]) => ({
        elagId: id,
        ...config,
      }))
      .sort((a, b) => Number(a.elagId) - Number(b.elagId));

    return (
      <div className="mt-5 mb-5">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            paddingLeft: "25px",
          }}
        >
          {elagPorts.map((elag) => (
            <div
              key={elag.elagId}
              onClick={() => {
                setSelectedElag(elag);
                setShowElagModal(true);
              }}
              style={{
                cursor: "pointer",
                width: "45px",
              }}
            >
              <div className="d-flex flex-column justify-content-between">
                <img
                  src={elag["Admin Status"] >= "1" ? PortUP : PortRED}
                  width={45}
                  height={45}
                  alt={`ELAG Port ${elag.elagId}`}
                />
                <div
                  className="text-center"
                  style={{ color: "initial", fontSize: "10px" }}
                >
                  <p className="mb-0">ELAG {elag.elagId}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const handleRefreshAll = async () => {
    try {
      // Refresh both interface and ELAG data
      await Promise.all([
        fetchElagConfig(),
        fetchInterfaceConfig(),
        fetchInterfaceData(),
        fetchInterfaceInfo(),
      ]);
    } catch (error) {
      console.error("Error refreshing data:", error);
    }
  };

  return (
    <React.Fragment>
      <div style={{ marginTop: "50px" }}>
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
                        <img
                          src={QSPF}
                          width={110}
                          height={70}
                          style={{ cursor: "pointer" }}
                        />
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

          <div>{renderPortLayout()}</div>
          <div>
            {renderElagPorts()} {/* Add this line */}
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
                            Interface Link Status{" "}
                            <i
                              className="ri-information-line"
                              id="hardwareDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <ReactApexChart
                          options={{
                            chart: {
                              height: 250,
                              type: "pie",
                              toolbar: {
                                show: false,
                              },
                            },
                            labels: ["Up", "Down"],
                            colors: ["#00E396", "#FF4560"],
                            legend: {
                              position: "top",
                              horizontalAlign: "right",
                              fontSize: "14px",
                              markers: {
                                width: 12,
                                height: 12,
                                radius: 6,
                              },
                            },
                            dataLabels: {
                              enabled: false,
                            },
                            stroke: {
                              width: 0,
                            },
                            tooltip: {
                              y: {
                                formatter: function (value) {
                                  return value;
                                },
                              },
                            },
                          }}
                          series={[linkUpCount, linkDownCount]}
                          type="pie"
                          height={250}
                        />
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="hardwareDistribution"
                        innerClassName="tooltip-style"
                      >
                        Interface Link Status Distribution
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
                              className="ri-information-line"
                              id="speedDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <ReactApexChart
                          options={{
                            chart: {
                              height: 250,
                              type: "pie",
                              toolbar: {
                                show: false,
                              },
                            },
                            labels: Object.keys(speedCounts),
                            colors: [
                              "#008FFB",
                              "#00E396",
                              "#FEB019",
                              "#FF4560",
                              "#775DD0",
                            ],
                            legend: {
                              position: "top",
                              horizontalAlign: "right",
                              fontSize: "14px",
                              markers: {
                                width: 12,
                                height: 12,
                                radius: 6,
                              },
                            },
                            dataLabels: {
                              enabled: false,
                            },
                            stroke: {
                              width: 0,
                            },
                            tooltip: {
                              y: {
                                formatter: function (value) {
                                  return value;
                                },
                              },
                            },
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
          <ElagConfigModal
            isOpen={showElagModal}
            toggle={() => {
              setShowElagModal(false);
              setSelectedElag(null); // Reset selected ELAG when closing
            }}
            elagData={selectedElag}
            deviceID={deviceIpAddress}
            onConfigUpdate={() => {
              fetchElagConfig();
            }}
          />
          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            modalProps={modalProps}
            goldstonemodalProps={goldstonemodalProps}
            deviceID={deviceID}
          />
        </>
      </div>
      {tooltipContent && tooltipPosition && (
        <CustomTooltip content={tooltipContent} position={tooltipPosition} />
      )}
    </React.Fragment>
  );
};

export default Interface;
