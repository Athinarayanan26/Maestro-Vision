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
import PortRED from "../../../../assets/images/device/image (7).png";
import PortUP from "../../../../assets/images/device/image (8).png";
import { useParams } from "react-router-dom";
import {
  GET_INTERFACE_INTFINFO,
  GET_ELAG_CONFIG,
} from "../../../../helpers/url_helper";
import axios from "axios";
import ReactApexChart from "react-apexcharts";
import { PORT_LIST } from "../../../../common/locale";

const Interface = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;

  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" });
  const [showModal, setShowModal] = useState(false);
  const [deviceID, setDeviceID] = useState(deviceIpAddress);
  const [searchTerm, setSearchTerm] = useState("");
  const [interfaceStatusData, setInterfaceStatusData] = useState({});
  const [interfaceInfoData, setInterfaceInfoData] = useState({});
  const [elagConfigData, setElagConfigData] = useState({});
  const [showElagModal, setShowElagModal] = useState(false);
  const [selectedElag, setSelectedElag] = useState(null);
  const [showLegend, setShowLegend] = useState(false);

  const elagRef = useRef(null);

  const interfaceDataSet = useSelector(
    (state) => state.AdvancedPP_reducer?.pro_getinterfaceconfig
  );

  const deviceVersion = "OCTEONTX";

  const fetchElagConfig = async () => {
    try {
      const response = await axios.post(GET_ELAG_CONFIG, {
        deviceId: deviceIpAddress,
      });

      if (response) {
        setElagConfigData(response);
        // Also refresh the ELAG table if needed
        if (elagRef.current) {
          elagRef.current.fetchElagConfig();
        }
      }
    } catch (error) {
      console.error("Error fetching ELAG config:", error);
    }
  };

  // Call fetchElagConfig in useEffect
  useEffect(() => {
    if (deviceIpAddress) {
      fetchElagConfig();
      fetchInterfaceInfo();
    }
  }, [deviceIpAddress]);

  const fetchInterfaceInfo = async () => {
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
    }
  };

  const interfaceDataAdvance =
    interfaceDataSet || interfaceDataSet.length >= 0
      ? interfaceDataSet["Interface Id"]
      : [];

  var total_interface = 0;
  if (interfaceDataAdvance) {
    total_interface = Object.values(interfaceDataAdvance).length;
  }

  const interfaceStatus = Object.entries(
    interfaceDataAdvance ? interfaceDataAdvance : [{}]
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

  const speeds = Object.values(interfaceInfoData?.["Interface Id"] || {}).map(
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

  useEffect(() => {
    if (!showElagModal) {
      // Refresh ELAG data when modal closes
      fetchElagConfig();
    }
  }, [showElagModal]);

  // Destructure with the correct property names
  const { upCount: linkUpCount, downCount: linkDownCount } =
    calculateLinkStatus();

  const NoInterface = !interfaceStatus || interfaceStatus.length === 0;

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
          <div className="d-flex align-items-center mb-2">
            <img src={PortUP} width={25} height={25} alt="Port Up" />
            <span style={{ marginLeft: "10px", fontSize: "11px" }}>
              Link Status: Up
            </span>
          </div>
          <div className="d-flex align-items-center">
            <img src={PortRED} width={25} height={25} alt="Port Down" />
            <span style={{ marginLeft: "10px", fontSize: "11px" }}>
              Link Status: Down
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderPortLayout = () => {
    const updatedPorts = PORT_LIST.map((port) => {
      const match = interfaceInfoData?.["Interface Id"]
        ? interfaceInfoData["Interface Id"][port.name]
        : null;
      return match
        ? {
            ...port,
            ...match,
            isHighSpeed: match.Speed === 100000,
          }
        : port;
    });

    const newPorts = [];

    if (interfaceInfoData?.["Interface Id"]) {
      const interfaces = Object.entries(interfaceInfoData["Interface Id"])
        .map(([name, details]) => ({
          name,
          ...details,
          isHighSpeed: details.Speed === 100000,
        }))
        .filter((port) =>
          port.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const existingPortNames = new Set(PORT_LIST.map((p) => p.name));

      interfaces.forEach((iface) => {
        if (!existingPortNames.has(iface.name)) {
          newPorts.push({ ...iface });
        }
      });
    }

    const sortByName = (a, b) => {
      const parse = (str) =>
        str.split(/(\d+|_)/).map((part) => {
          if (part === "_") return "";
          return isNaN(part) ? part : parseInt(part, 10);
        });

      const aParts = parse(a.name);
      const bParts = parse(b.name);

      for (let i = 0; i < Math.max(aParts.length, bParts.length); i++) {
        if (aParts[i] === undefined) return -1;
        if (bParts[i] === undefined) return 1;
        if (aParts[i] < bParts[i]) return -1;
        if (aParts[i] > bParts[i]) return 1;
      }
      return 0;
    };

    const separateOddEven = (list) => {
      return {
        oddPorts: list.filter((_, i) => i % 2 === 0),
        evenPorts: list.filter((_, i) => i % 2 !== 0),
      };
    };

    const { oddPorts: firstRowOdd, evenPorts: firstRowEven } =
      separateOddEven(updatedPorts);

    const { oddPorts: secondRowOdd, evenPorts: secondRowEven } =
      separateOddEven(newPorts.sort(sortByName));

    const renderRow = (ports, isTopRow) => (
      <div style={{ display: "flex", gap: "1px", marginBottom: "10px" }}>
        {ports.map((port) => renderPort(port, isTopRow))}
      </div>
    );

    return (
      <div style={{ position: "relative", padding: "20px 0px" }}>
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
          className="d-flex flex-row gap-3 mb-4 ps-3 overflow-auto  "
          style={{
            maxWidth: "100%",
          }}
        >
          {/* Static port block */}
          <div
            className="d-flex flex-column"
            style={{
              paddingLeft: "25px",
            }}
          >
            {renderRow(firstRowOdd, true)}
            {renderRow(firstRowEven, false)}
          </div>

          {/* New ports from API block */}
          {newPorts.length > 0 && (
            <div
              className="d-flex flex-column"
              style={{
                paddingLeft: "25px",
              }}
            >
              {renderRow(secondRowOdd, true)}
              {renderRow(secondRowEven, false)}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPort = (port, isTopRow) => {
    const interfaceStatus = interfaceStatusData?.["Interface Id"]?.[port.name];

    const interfaceInfo = interfaceInfoData?.["Interface Id"]?.[port.name];

    const adminStatus = String(interfaceStatus?.["Admin Status"]) === "1";
    const linkStatus =
      interfaceInfo?.["Port Info"]?.["Link Status"]?.toLowerCase() === "up";

    const portImage = linkStatus ? PortUP : PortRED;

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

    if (elagPorts.length > 0) {
      return (
        <div className="mt-5 mb-5">
          <div
            className="d-flex flex-column justify-content-between"
            style={{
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
    }

    return null;
  };

  const handleRefreshAll = async () => {
    try {
      // Refresh both interface and ELAG data
      await Promise.all([fetchElagConfig(), fetchInterfaceInfo()]);
    } catch (error) {
      console.error("Error refreshing data:", error);
    }
  };

  return (
    <React.Fragment>
      <div style={{ marginTop: "50px" }}>
        <div>{renderPortLayout()}</div>
        <div>{renderElagPorts()}</div>
        {/* <HistoricalGraph deviceId={deviceIpAddress} /> */}
        <div className="mb-12">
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
      </div>
    </React.Fragment>
  );
};

export default Interface;
