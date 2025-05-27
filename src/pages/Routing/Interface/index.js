import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  UncontrolledTooltip,
  Placeholder,
} from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { Modals } from "../../Layer/XConnect/Modal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import PortUP from "../../../assets/images/device/image (8).png";
import PortDOWN from "../../../assets/images/device/image (9).png";
import PortRED from "../../../assets/images/device/image (7).png";
import QSPF from "../../../assets/images/device/qspf.png";
import { useParams } from "react-router-dom";
import { SimplePie } from "../../Charts/PieCharts";
import { toast } from "react-toastify";
import { GET_DEVICES_LIST_URL } from "../../../helpers/url_helper";
import axios from "axios";
import TrafficChart from "../../DeviceManagement/TrafficChart";
import NoDataFound from "../../DeviceManagement/Pro/NoData";
import ReactApexChart from "react-apexcharts";

const Interface = (props) => {
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceVersion = useParams().osVersion;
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
  const [searchValue, setSearchValue] = useState("");
  const [platformName, setPlatformName] = useState("");
  const [tooltipContent, setTooltipContent] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);
  const [showLegend, setShowLegend] = useState(false);

  const PortLegend = ({ isOpen, toggle }) => {
    return (
      <div
        className="port-legend-popup"
        style={{
          display: isOpen ? "block" : "none",
          position: "absolute",
          right: "40px",
          top: "30px",
          background: "white",
          padding: "10px",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          zIndex: 1000,
          border: "1px solid #e2e8f0",
          width: "220px",
        }}
      >
        <div>
          {/* Port UP - Admin Up, Oper Up */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <img src={PortUP} width={25} height={25} alt="Port Up" />
            <div style={{ marginLeft: "10px", fontSize: "11px" }}>
              <div>Admin: Up | Oper: Up</div>
            </div>
          </div>

          {/* Port RED - Admin Up, Oper Down */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <img src={PortRED} width={25} height={25} alt="Port Red" />
            <div style={{ marginLeft: "10px", fontSize: "11px" }}>
              <div>Admin: Up | Oper: Down</div>
            </div>
          </div>

          {/* Port DOWN - Admin Down */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={PortDOWN} width={25} height={25} alt="Port Down" />
            <div style={{ marginLeft: "10px", fontSize: "11px" }}>
              <div>Admin: Down | Oper: Down</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  useEffect(() => {
    const fetchDeviceStatus = async () => {
      try {
        const requestBody = {
          pageNo: 1,
          pageSize: 10,
          sortBy: "deviceId",
          sortOrder: "ASC",
          deviceId: deviceIpAddress,
        };

        const response = await axios.post(GET_DEVICES_LIST_URL, requestBody);

        const device = response?.deviceListResponseDTO?.find(
          (device) => device.deviceId === deviceIpAddress
        );

        if (device?.systemInfo?.platformName) {
          setPlatformName(device.systemInfo.platformName);
        }
      } catch (error) {
        console.error("Error fetching device status:", error);
        // setDeviceStatus("unreachable");
      }
    };
    // Initial fetch
    fetchDeviceStatus();
    // Poll every 30 seconds
    const intervalId = setInterval(fetchDeviceStatus, 30000);
    return () => clearInterval(intervalId);
  }, [deviceIpAddress]);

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

  // redux data
  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer?.interfaceData
  );
  const InterfaceDataLoading = useSelector(
    (state) => state.Interface_reducer?.InterfaceDataLoading
  );

  const upCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "up"
  )?.length;

  const downCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "down"
  )?.length;

  const speeds = interfaceDataSet?.interfaceList?.map((interfaces) =>
    interfaces?.speed?.toLowerCase()
  );

  const speedCounts = speeds?.reduce((acc, speed) => {
    acc[speed] = (acc[speed] || 0) + 1;
    return acc;
  }, {});

  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  const chosenDeviceInfo = (event, deviceInfo) => {
    setInterfaceData([]);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceIpAddress));
  };

  useEffect(() => {
    dispatch(getInterfaceData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);

  useEffect(() => {
    setInterfaceData(interfaceDataSet?.interfaceList);
    setInterfaceDataSearch(interfaceDataSet?.interfaceList);
    setPiuInterfaceData(interfaceDataSet?.piuList);
    setportChannelData(interfaceDataSet?.portChannelDTOList);
    setPortchannelDataSearch(interfaceDataSet?.portChannelDTOList);

    // Apply search filter if there's a search value
    if (searchValue) {
      searchByDeviceId(searchValue);
    }
  }, [interfaceDataSet, showModal]);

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
    setSearchValue(val);
    if (!val) {
      setInterfaceData(interfaceDataSearch);
      setportChannelData(portchannelSearch);
    } else {
      val = val.toLowerCase();
      setInterfaceData(
        interfaceDataSearch?.filter((device) =>
          device.name.toLowerCase().includes(val)
        )
      );
      setportChannelData(
        portchannelSearch?.filter((device) =>
          device.name.toLowerCase().includes(val)
        )
      );
    }
  };

  const NoInterface =
    !interfaceDataSet?.interfaceList ||
    interfaceDataSet.interfaceList.length === 0;

  // Ensure speedCounts is defined and has values
  const hasSpeedCounts = speedCounts && Object.keys(speedCounts).length > 0;

  const StatusLED = ({ status, label }) => {
    const isUp = status?.toLowerCase() === "up";
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center", // Center align vertically
          gap: "4px", // Consistent spacing between LED and label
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
            flexShrink: 0, // Prevent LED from shrinking
          }}
        ></div>
        <span
          style={{
            fontSize: "11px",
            lineHeight: "1", // Ensure consistent text height
          }}
        >
          {label}
        </span>
      </div>
    );
  };

  // Update the CustomTooltip component with better styling
  const CustomTooltip = ({ content, position }) => {
    if (!position) return null;

    return (
      <div
        style={{
          position: "fixed",
          left: position.x + "px",
          top: position.y - 10 + "px", // Adjust offset to prevent flickering
          transform: "translate(-50%, -100%)",
          // background: 'rgba(17, 24, 39, 0.95)',
          background: "#d9d9d9", // gray-100
          // background: 'rgba(107, 114, 128, 0.95)', // gray-500 with opacity
          // color: '#e5e7eb',
          color: "#000000", // gray-100
          padding: "8px 12px", // Reduced padding
          borderRadius: "6px",
          fontSize: "12px", // Smaller font
          zIndex: 9999,
          pointerEvents: "none",
          whiteSpace: "nowrap",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          maxWidth: "180px", // Limit maximum width
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(8px)",
        }}
      >
        {content}
      </div>
    );
  };

  return (
    <React.Fragment>
      <ToastContainer />
      <div>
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
                {InterfaceDataLoading
                  ? [...Array(4)].map((_, index) => (
                      <Placeholder key={index} animation="glow" className="m-2">
                        <Placeholder
                          style={{ width: "110px", height: "70px" }}
                        />
                      </Placeholder>
                    ))
                  : (piuInterfaceData || []).map((piu) => {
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

          <Card className="border border-2 rounded-3">
            <CardBody>
              {/* Add a scrollable container */}
              <div
                style={{
                  overflowX: "auto",
                  minWidth: "100%",
                  paddingBottom: "10px", // Add padding to show scroll bar clearly
                }}
              >
                {/* Add a minimum width container to prevent layout collapse */}
                <div style={{ minWidth: "1000px" }}>
                  {!interfaceData || interfaceData.length === 0 ? (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: "200px",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      <NoDataFound />
                    </div>
                  ) : (
                    <>
                      {interfaceData && (
                        <>
                          {platformName.includes("as7712_32x") ||
                          platformName.includes("b6510-32c") ? (
                            <div style={{ marginBottom: "30px" }}>
                              <div style={{ position: "relative" }}>
                                {/* Legend Icon */}
                                <div
                                  style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "5px",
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
                                    padding: "25px",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "40px",
                                  }}
                                >
                                  {/* Ports Container */}
                                  <div
                                    style={{
                                      display: "grid",
                                      gridTemplateRows: "repeat(2, auto)",
                                      gap: "40px",
                                    }}
                                  >
                                    {/* Split interfaces into two rows */}
                                    {[0, 1].map((rowIndex) => {
                                      const halfLength = Math.ceil(
                                        interfaceData.length / 2
                                      );
                                      const rowPorts =
                                        rowIndex === 0
                                          ? interfaceData.slice(0, halfLength)
                                          : interfaceData.slice(halfLength);

                                      // Split row ports into groups of 4
                                      const groups = [];
                                      for (
                                        let i = 0;
                                        i < rowPorts.length;
                                        i += 4
                                      ) {
                                        groups.push(rowPorts.slice(i, i + 4));
                                      }

                                      return (
                                        <div
                                          key={rowIndex}
                                          style={{
                                            display: "flex",
                                            gap: "40px",
                                            marginBottom:
                                              rowIndex === 0 ? "-30px" : "0",
                                          }}
                                        >
                                          {groups.map((group, groupIndex) => (
                                            <div
                                              key={groupIndex}
                                              style={{
                                                display: "flex",
                                                gap: "0px",
                                              }}
                                            >
                                              {group.map((port) => (
                                                <div
                                                  key={port.name}
                                                  onClick={() => {
                                                    if (port?.isLicensed) {
                                                      setGoldstoneModalProps(
                                                        port
                                                      );
                                                      setModalProps({
                                                        section: deviceVersion,
                                                      });
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                      setShowModal(true);
                                                    } else {
                                                      toast.warning(
                                                        "License Required.",
                                                        { autoClose: 1000 }
                                                      );
                                                    }
                                                  }}
                                                  style={{
                                                    cursor: "pointer",
                                                    opacity: port?.isLicensed
                                                      ? 1
                                                      : 0.2,
                                                  }}
                                                  onMouseEnter={(e) => {
                                                    const rect =
                                                      e.currentTarget.getBoundingClientRect();
                                                    const scrollTop =
                                                      window.pageYOffset ||
                                                      document.documentElement
                                                        .scrollTop;
                                                    const scrollLeft =
                                                      window.pageXOffset ||
                                                      document.documentElement
                                                        .scrollLeft;

                                                    setTooltipContent(
                                                      <div
                                                        style={{
                                                          display: "flex",
                                                          flexDirection:
                                                            "column",
                                                          gap: "2px",
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            borderBottom:
                                                              "1px solid rgba(255, 255, 255, 0.1)",
                                                            paddingBottom:
                                                              "4px",
                                                            marginBottom: "4px",
                                                            fontSize: "12px",
                                                            fontWeight: "bold",
                                                          }}
                                                        >
                                                          {port.name}{" "}
                                                          &nbsp;&nbsp;
                                                          <span
                                                            style={{
                                                              backgroundColor:
                                                                "#737373", // more contrast
                                                              color: "#fafafa", // light text for readability
                                                              padding:
                                                                "2px 6px",
                                                              borderRadius:
                                                                "4px",
                                                              fontSize: "10px",
                                                              fontWeight:
                                                                "bold",
                                                              // border: '1px solid #525252'
                                                            }}
                                                          >
                                                            {port.speed}
                                                          </span>
                                                        </div>

                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center", // Center align vertically
                                                            justifyContent:
                                                              "center", // Center the status indicators
                                                            gap: "16px", // Space between the two status indicators
                                                          }}
                                                        >
                                                          <StatusLED
                                                            status={
                                                              port.adminStatus
                                                                ? "Up"
                                                                : "Down"
                                                            }
                                                            label="Admin"
                                                          />
                                                          <StatusLED
                                                            status={
                                                              port.operationStatus
                                                            }
                                                            label="Oper"
                                                          />
                                                        </div>
                                                      </div>
                                                    );
                                                    setTooltipPosition({
                                                      x:
                                                        rect.left +
                                                        rect.width / 2 +
                                                        scrollLeft,
                                                      y: rect.top,
                                                    });
                                                  }}
                                                  onMouseLeave={() => {
                                                    setTooltipContent(null);
                                                    setTooltipPosition(null);
                                                  }}
                                                >
                                                  <div className="d-flex flex-column align-items-center justify-content-between">
                                                    {rowIndex === 0 && (
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                          &nbsp;
                                                        </p>
                                                      </div>
                                                    )}
                                                    <img
                                                      src={
                                                        port?.adminStatus
                                                          ? port?.operationStatus?.toLowerCase() ===
                                                            "up"
                                                            ? PortUP
                                                            : PortRED
                                                          : PortDOWN
                                                      }
                                                      width={45}
                                                      height={45}
                                                      alt={`Port ${port?.operationStatus}`}
                                                      style={
                                                        rowIndex === 0
                                                          ? {
                                                              transform:
                                                                "rotate(180deg)",
                                                            }
                                                          : {}
                                                      }
                                                    />
                                                    {rowIndex === 1 && (
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                          &nbsp;
                                                        </p>
                                                      </div>
                                                    )}
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          ))}
                                        </div>
                                      );
                                    })}
                                  </div>

                                  {/* Port Channels */}
                                  <div
                                    style={{
                                      display: "flex",
                                      gap: "20px",
                                      marginTop: "20px",
                                    }}
                                  >
                                    {(portChannelData || []).map(
                                      (portchannel) => (
                                        <div
                                          key={portchannel.name}
                                          onClick={() => {
                                            setGoldstoneModalProps(portchannel);
                                            setModalProps({
                                              portchannel,
                                              section: "portchannel",
                                            });
                                            setDeviceID(deviceIpAddress);
                                            setShowModal(true);
                                          }}
                                          style={{
                                            cursor: "pointer",
                                          }}
                                          // Add to port channel elements
                                          onMouseEnter={(e) => {
                                            const rect =
                                              e.currentTarget.getBoundingClientRect();

                                            setTooltipContent(
                                              <div
                                                style={{
                                                  display: "flex",
                                                  flexDirection: "column",
                                                  gap: "2px",
                                                }}
                                              >
                                                <div
                                                  style={{
                                                    borderBottom:
                                                      "1px solid #a3a3a3",
                                                    paddingBottom: "4px",
                                                    marginBottom: "4px",
                                                    fontSize: "12px",
                                                    fontWeight: "bold",
                                                    color: "#262626",
                                                  }}
                                                >
                                                  {portchannel.name}
                                                </div>

                                                <StatusLED
                                                  status={
                                                    portchannel.adminStatus
                                                  }
                                                  label="Admin"
                                                />

                                                <div
                                                  style={{
                                                    marginTop: "4px",
                                                    fontSize: "11px",
                                                    display: "flex",
                                                    gap: "4px",
                                                  }}
                                                >
                                                  <div
                                                    style={{
                                                      color: "#525252",
                                                      marginBottom: "2px",
                                                    }}
                                                  >
                                                    Members:
                                                  </div>
                                                  <div
                                                    style={{
                                                      display: "flex",
                                                      flexWrap: "wrap",
                                                      gap: "2px",
                                                      color: "#404040",
                                                    }}
                                                  >
                                                    {!portchannel.memberPorts ||
                                                    portchannel.memberPorts
                                                      .length === 0
                                                      ? "None"
                                                      : portchannel.memberPorts.map(
                                                          (port, index) => (
                                                            <span key={port}>
                                                              {port.replace(
                                                                "Ethernet",
                                                                ""
                                                              )}
                                                              {index <
                                                              portchannel
                                                                .memberPorts
                                                                .length -
                                                                1
                                                                ? ", "
                                                                : ""}
                                                            </span>
                                                          )
                                                        )}
                                                  </div>
                                                </div>
                                              </div>
                                            );
                                            setTooltipPosition({
                                              x: rect.left + rect.width / 2,
                                              y: rect.top, // Remove scroll offset since we're using fixed positioning
                                            });
                                          }}
                                          onMouseLeave={() => {
                                            setTooltipContent(null);
                                            setTooltipPosition(null);
                                          }}
                                        >
                                          <div className="d-flex flex-column align-items-center justify-content-between">
                                            <div className="d-flex align-items-center justify-content-center">
                                              <img
                                                src={
                                                  portchannel?.adminStatus?.toLowerCase() ===
                                                  "up"
                                                    ? PortUP
                                                    : PortDOWN
                                                }
                                                width={45}
                                                height={45}
                                                alt={`Port ${portchannel?.adminStatus}`}
                                              />
                                            </div>
                                            <div
                                              className="text-center"
                                              style={{
                                                color: "initial",
                                                fontSize: "10px",
                                              }}
                                            >
                                              <p className="mb-0">
                                                {portchannel?.name?.replace(
                                                  "PortChannel",
                                                  "PC"
                                                )}
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      )
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : platformName.includes("as7326_56x") ? (
                            <div style={{ marginBottom: "30px" }}>
                              <div style={{ position: "relative" }}>
                                {/* Legend Icon */}
                                <div
                                  style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "5px",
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
                                <div style={{ padding: "25px" }}>
                                  {/* First Two Rows Container */}
                                  <div
                                    style={{
                                      display: "grid",
                                      gridTemplateRows:
                                        "repeat(2, min-content)",
                                      rowGap: "0px",
                                      marginBottom: "10px",
                                    }}
                                  >
                                    {/* First Row (0-15) */}
                                    <div
                                      style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(8, 70px)",
                                        columnGap: "34px",
                                        justifyContent: "start",
                                      }}
                                    >
                                      {Array.from({ length: 8 }).map(
                                        (_, groupIndex) => (
                                          <div
                                            key={groupIndex}
                                            style={{
                                              display: "flex",
                                              gap: "10px",
                                            }}
                                          >
                                            {interfaceData
                                              .filter((port) => {
                                                const portNum = parseInt(
                                                  port.name.replace(
                                                    "Ethernet",
                                                    ""
                                                  )
                                                );
                                                return (
                                                  portNum >= groupIndex * 2 &&
                                                  portNum < groupIndex * 2 + 2
                                                );
                                              })
                                              .map((port) => (
                                                <div
                                                  key={port.name}
                                                  style={{
                                                    width: "35px",
                                                    display: "flex",
                                                    padding: "2px",
                                                    cursor: "pointer",
                                                  }}
                                                  onClick={() => {
                                                    if (
                                                      port?.isLicensed == true
                                                    ) {
                                                      //dispatch(getInterfaceData(deviceIpAddress));
                                                      setGoldstoneModalProps(
                                                        port
                                                      );
                                                      setModalProps({
                                                        section: deviceVersion,
                                                      });
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                      setShowModal(true);
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                    } else {
                                                      toast.warning(
                                                        "License Required.",
                                                        {
                                                          autoClose: 1000, // Display for 3 seconds
                                                        }
                                                      );
                                                    }
                                                  }}
                                                  onMouseEnter={(e) => {
                                                    const rect =
                                                      e.currentTarget.getBoundingClientRect();
                                                    const scrollTop =
                                                      window.pageYOffset ||
                                                      document.documentElement
                                                        .scrollTop;
                                                    const scrollLeft =
                                                      window.pageXOffset ||
                                                      document.documentElement
                                                        .scrollLeft;

                                                    setTooltipContent(
                                                      <div
                                                        style={{
                                                          display: "flex",
                                                          flexDirection:
                                                            "column",
                                                          gap: "2px",
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            borderBottom:
                                                              "1px solid rgba(255, 255, 255, 0.1)",
                                                            paddingBottom:
                                                              "4px",
                                                            marginBottom: "4px",
                                                            fontSize: "12px",
                                                            fontWeight: "bold",
                                                          }}
                                                        >
                                                          {port.name}{" "}
                                                          &nbsp;&nbsp;
                                                          <span
                                                            style={{
                                                              backgroundColor:
                                                                "#737373", // more contrast
                                                              color: "#fafafa", // light text for readability
                                                              padding:
                                                                "2px 6px",
                                                              borderRadius:
                                                                "4px",
                                                              fontSize: "10px",
                                                              fontWeight:
                                                                "bold",
                                                              // border: '1px solid #525252'
                                                            }}
                                                          >
                                                            {port.speed}
                                                          </span>
                                                        </div>

                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center", // Center align vertically
                                                            justifyContent:
                                                              "center", // Center the status indicators
                                                            gap: "16px", // Space between the two status indicators
                                                          }}
                                                        >
                                                          <StatusLED
                                                            status={
                                                              port.adminStatus
                                                                ? "Up"
                                                                : "Down"
                                                            }
                                                            label="Admin"
                                                          />
                                                          <StatusLED
                                                            status={
                                                              port.operationStatus
                                                            }
                                                            label="Oper"
                                                          />
                                                        </div>
                                                      </div>
                                                    );
                                                    setTooltipPosition({
                                                      x:
                                                        rect.left +
                                                        rect.width / 2 +
                                                        scrollLeft,
                                                      y: rect.top,
                                                    });
                                                  }}
                                                  onMouseLeave={() => {
                                                    setTooltipContent(null);
                                                    setTooltipPosition(null);
                                                  }}
                                                >
                                                  <div className="d-flex flex-column align-items-center justify-content-between">
                                                    <div
                                                      className="text-center"
                                                      style={{
                                                        color: "initial",
                                                        fontSize: "10px",
                                                      }}
                                                    >
                                                      <p className="mb-0">
                                                        {port?.name?.replace(
                                                          "Ethernet",
                                                          "Eth"
                                                        )}
                                                        &nbsp;
                                                      </p>
                                                    </div>
                                                    <div className="d-flex align-items-center justify-content-center">
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={45}
                                                        height={45}
                                                        alt={`Port ${port?.operationStatus}`}
                                                        style={{
                                                          transform:
                                                            "rotate(180deg)",
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                </div>
                                              ))}
                                          </div>
                                        )
                                      )}
                                    </div>

                                    {/* Second Row (16-31) + High Speed Ports */}
                                    <div
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        // justifyContent: 'space-between'
                                      }}
                                    >
                                      {/* Regular Speed Ports */}
                                      <div
                                        style={{
                                          display: "grid",
                                          gridTemplateColumns:
                                            "repeat(8, 70px)",
                                          columnGap: "34px",
                                          justifyContent: "start",
                                        }}
                                      >
                                        {Array.from({ length: 8 }).map(
                                          (_, groupIndex) => (
                                            <div
                                              key={groupIndex}
                                              style={{
                                                display: "flex",
                                                gap: "10px",
                                              }}
                                            >
                                              {interfaceData
                                                .filter((port) => {
                                                  const portNum = parseInt(
                                                    port.name.replace(
                                                      "Ethernet",
                                                      ""
                                                    )
                                                  );
                                                  return (
                                                    portNum >=
                                                      16 + groupIndex * 2 &&
                                                    portNum <
                                                      18 + groupIndex * 2
                                                  );
                                                })
                                                .map((port) => (
                                                  <div
                                                    key={port.name}
                                                    style={{
                                                      width: "35px",
                                                      display: "flex",
                                                      padding: "2px",
                                                      cursor: "pointer",
                                                    }}
                                                    onClick={() => {
                                                      if (
                                                        port?.isLicensed == true
                                                      ) {
                                                        //dispatch(getInterfaceData(deviceIpAddress));
                                                        setGoldstoneModalProps(
                                                          port
                                                        );
                                                        setModalProps({
                                                          section:
                                                            deviceVersion,
                                                        });
                                                        setDeviceID(
                                                          deviceIpAddress
                                                        );
                                                        setShowModal(true);
                                                        setDeviceID(
                                                          deviceIpAddress
                                                        );
                                                      } else {
                                                        toast.warning(
                                                          "License Required.",
                                                          {
                                                            autoClose: 1000, // Display for 3 seconds
                                                          }
                                                        );
                                                      }
                                                    }}
                                                    onMouseEnter={(e) => {
                                                      const rect =
                                                        e.currentTarget.getBoundingClientRect();
                                                      const scrollTop =
                                                        window.pageYOffset ||
                                                        document.documentElement
                                                          .scrollTop;
                                                      const scrollLeft =
                                                        window.pageXOffset ||
                                                        document.documentElement
                                                          .scrollLeft;

                                                      setTooltipContent(
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexDirection:
                                                              "column",
                                                            gap: "2px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              borderBottom:
                                                                "1px solid rgba(255, 255, 255, 0.1)",
                                                              paddingBottom:
                                                                "4px",
                                                              marginBottom:
                                                                "4px",
                                                              fontSize: "12px",
                                                              fontWeight:
                                                                "bold",
                                                            }}
                                                          >
                                                            {port.name}{" "}
                                                            &nbsp;&nbsp;
                                                            <span
                                                              style={{
                                                                backgroundColor:
                                                                  "#737373", // more contrast
                                                                color:
                                                                  "#fafafa", // light text for readability
                                                                padding:
                                                                  "2px 6px",
                                                                borderRadius:
                                                                  "4px",
                                                                fontSize:
                                                                  "10px",
                                                                fontWeight:
                                                                  "bold",
                                                                // border: '1px solid #525252'
                                                              }}
                                                            >
                                                              {port.speed}
                                                            </span>
                                                          </div>

                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "center", // Center align vertically
                                                              justifyContent:
                                                                "center", // Center the status indicators
                                                              gap: "16px", // Space between the two status indicators
                                                            }}
                                                          >
                                                            <StatusLED
                                                              status={
                                                                port.adminStatus
                                                                  ? "Up"
                                                                  : "Down"
                                                              }
                                                              label="Admin"
                                                            />
                                                            <StatusLED
                                                              status={
                                                                port.operationStatus
                                                              }
                                                              label="Oper"
                                                            />
                                                          </div>
                                                        </div>
                                                      );
                                                      setTooltipPosition({
                                                        x:
                                                          rect.left +
                                                          rect.width / 2 +
                                                          scrollLeft,
                                                        y: rect.top,
                                                      });
                                                    }}
                                                    onMouseLeave={() => {
                                                      setTooltipContent(null);
                                                      setTooltipPosition(null);
                                                    }}
                                                  >
                                                    <div className="d-flex flex-column align-items-center justify-content-between">
                                                      <div className="d-flex align-items-center justify-content-center">
                                                        <img
                                                          src={
                                                            port?.adminStatus
                                                              ? port?.operationStatus?.toLowerCase() ===
                                                                "up"
                                                                ? PortUP
                                                                : PortRED
                                                              : PortDOWN
                                                          }
                                                          width={45}
                                                          height={45}
                                                          alt={`Port ${port?.operationStatus}`}
                                                        />
                                                      </div>
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                          &nbsp;
                                                        </p>
                                                      </div>
                                                    </div>
                                                  </div>
                                                ))}
                                            </div>
                                          )
                                        )}
                                      </div>

                                      {/* High Speed Ports Row 2 */}
                                      <div
                                        style={{
                                          marginLeft: "66px",
                                          display: "flex",
                                          gap: "24px",
                                        }}
                                      >
                                        {[
                                          [48, 52],
                                          [56, 60],
                                        ].map((portPair, index) => (
                                          <div
                                            key={index}
                                            style={{
                                              display: "flex",
                                              gap: "10px",
                                            }}
                                          >
                                            {portPair.map((portNum) => {
                                              const port = interfaceData.find(
                                                (p) =>
                                                  parseInt(
                                                    p.name.replace(
                                                      "Ethernet",
                                                      ""
                                                    )
                                                  ) === portNum
                                              );
                                              return port ? (
                                                <div
                                                  key={port.name}
                                                  style={{
                                                    width: "35px",
                                                    display: "flex",
                                                    padding: "2px",
                                                    cursor: "pointer",
                                                  }}
                                                  onClick={() => {
                                                    if (
                                                      port?.isLicensed == true
                                                    ) {
                                                      //dispatch(getInterfaceData(deviceIpAddress));
                                                      setGoldstoneModalProps(
                                                        port
                                                      );
                                                      setModalProps({
                                                        section: deviceVersion,
                                                      });
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                      setShowModal(true);
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                    } else {
                                                      toast.warning(
                                                        "License Required.",
                                                        {
                                                          autoClose: 1000, // Display for 3 seconds
                                                        }
                                                      );
                                                    }
                                                  }}
                                                  onMouseEnter={(e) => {
                                                    const rect =
                                                      e.currentTarget.getBoundingClientRect();
                                                    const scrollTop =
                                                      window.pageYOffset ||
                                                      document.documentElement
                                                        .scrollTop;
                                                    const scrollLeft =
                                                      window.pageXOffset ||
                                                      document.documentElement
                                                        .scrollLeft;

                                                    setTooltipContent(
                                                      <div
                                                        style={{
                                                          display: "flex",
                                                          flexDirection:
                                                            "column",
                                                          gap: "2px",
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            borderBottom:
                                                              "1px solid rgba(255, 255, 255, 0.1)",
                                                            paddingBottom:
                                                              "4px",
                                                            marginBottom: "4px",
                                                            fontSize: "12px",
                                                            fontWeight: "bold",
                                                          }}
                                                        >
                                                          {port.name}{" "}
                                                          &nbsp;&nbsp;
                                                          <span
                                                            style={{
                                                              backgroundColor:
                                                                "#737373", // more contrast
                                                              color: "#fafafa", // light text for readability
                                                              padding:
                                                                "2px 6px",
                                                              borderRadius:
                                                                "4px",
                                                              fontSize: "10px",
                                                              fontWeight:
                                                                "bold",
                                                              // border: '1px solid #525252'
                                                            }}
                                                          >
                                                            {port.speed}
                                                          </span>
                                                        </div>

                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center", // Center align vertically
                                                            justifyContent:
                                                              "center", // Center the status indicators
                                                            gap: "16px", // Space between the two status indicators
                                                          }}
                                                        >
                                                          <StatusLED
                                                            status={
                                                              port.adminStatus
                                                                ? "Up"
                                                                : "Down"
                                                            }
                                                            label="Admin"
                                                          />
                                                          <StatusLED
                                                            status={
                                                              port.operationStatus
                                                            }
                                                            label="Oper"
                                                          />
                                                        </div>
                                                      </div>
                                                    );
                                                    setTooltipPosition({
                                                      x:
                                                        rect.left +
                                                        rect.width / 2 +
                                                        scrollLeft,
                                                      y: rect.top,
                                                    });
                                                  }}
                                                  onMouseLeave={() => {
                                                    setTooltipContent(null);
                                                    setTooltipPosition(null);
                                                  }}
                                                >
                                                  <div className="d-flex flex-column align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center justify-content-center">
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={45}
                                                        height={45}
                                                        alt={`Port ${port?.operationStatus}`}
                                                      />
                                                    </div>
                                                    <div
                                                      className="text-center"
                                                      style={{
                                                        color: "initial",
                                                        fontSize: "10px",
                                                      }}
                                                    >
                                                      <p className="mb-0">
                                                        {port?.name?.replace(
                                                          "Ethernet",
                                                          "Eth"
                                                        )}
                                                        &nbsp;
                                                      </p>
                                                    </div>
                                                  </div>
                                                </div>
                                              ) : null;
                                            })}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Third Row Container */}
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      // justifyContent: 'space-between'
                                    }}
                                  >
                                    {/* Regular Speed Ports */}
                                    <div
                                      style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(8, 70px)",
                                        columnGap: "34px",
                                        justifyContent: "start",
                                      }}
                                    >
                                      {Array.from({ length: 8 }).map(
                                        (_, groupIndex) => (
                                          <div
                                            key={groupIndex}
                                            style={{
                                              display: "flex",
                                              gap: "10px",
                                            }}
                                          >
                                            {interfaceData
                                              .filter((port) => {
                                                const portNum = parseInt(
                                                  port.name.replace(
                                                    "Ethernet",
                                                    ""
                                                  )
                                                );
                                                return (
                                                  portNum >=
                                                    32 + groupIndex * 2 &&
                                                  portNum < 34 + groupIndex * 2
                                                );
                                              })
                                              .map((port) => (
                                                <div
                                                  key={port.name}
                                                  style={{
                                                    width: "35px",
                                                    display: "flex",
                                                    padding: "2px",
                                                    cursor: "pointer",
                                                  }}
                                                  onClick={() => {
                                                    if (
                                                      port?.isLicensed == true
                                                    ) {
                                                      //dispatch(getInterfaceData(deviceIpAddress));
                                                      setGoldstoneModalProps(
                                                        port
                                                      );
                                                      setModalProps({
                                                        section: deviceVersion,
                                                      });
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                      setShowModal(true);
                                                      setDeviceID(
                                                        deviceIpAddress
                                                      );
                                                    } else {
                                                      toast.warning(
                                                        "License Required.",
                                                        {
                                                          autoClose: 1000, // Display for 3 seconds
                                                        }
                                                      );
                                                    }
                                                  }}
                                                  onMouseEnter={(e) => {
                                                    const rect =
                                                      e.currentTarget.getBoundingClientRect();
                                                    const scrollTop =
                                                      window.pageYOffset ||
                                                      document.documentElement
                                                        .scrollTop;
                                                    const scrollLeft =
                                                      window.pageXOffset ||
                                                      document.documentElement
                                                        .scrollLeft;

                                                    setTooltipContent(
                                                      <div
                                                        style={{
                                                          display: "flex",
                                                          flexDirection:
                                                            "column",
                                                          gap: "2px",
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            borderBottom:
                                                              "1px solid rgba(255, 255, 255, 0.1)",
                                                            paddingBottom:
                                                              "4px",
                                                            marginBottom: "4px",
                                                            fontSize: "12px",
                                                            fontWeight: "bold",
                                                          }}
                                                        >
                                                          {port.name}{" "}
                                                          &nbsp;&nbsp;
                                                          <span
                                                            style={{
                                                              backgroundColor:
                                                                "#737373", // more contrast
                                                              color: "#fafafa", // light text for readability
                                                              padding:
                                                                "2px 6px",
                                                              borderRadius:
                                                                "4px",
                                                              fontSize: "10px",
                                                              fontWeight:
                                                                "bold",
                                                              // border: '1px solid #525252'
                                                            }}
                                                          >
                                                            {port.speed}
                                                          </span>
                                                        </div>

                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center", // Center align vertically
                                                            justifyContent:
                                                              "center", // Center the status indicators
                                                            gap: "16px", // Space between the two status indicators
                                                          }}
                                                        >
                                                          <StatusLED
                                                            status={
                                                              port.adminStatus
                                                                ? "Up"
                                                                : "Down"
                                                            }
                                                            label="Admin"
                                                          />
                                                          <StatusLED
                                                            status={
                                                              port.operationStatus
                                                            }
                                                            label="Oper"
                                                          />
                                                        </div>
                                                      </div>
                                                    );
                                                    setTooltipPosition({
                                                      x:
                                                        rect.left +
                                                        rect.width / 2 +
                                                        scrollLeft,
                                                      y: rect.top,
                                                    });
                                                  }}
                                                  onMouseLeave={() => {
                                                    setTooltipContent(null);
                                                    setTooltipPosition(null);
                                                  }}
                                                >
                                                  <div className="d-flex flex-column align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center justify-content-center">
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={45}
                                                        height={45}
                                                        alt={`Port ${port?.operationStatus}`}
                                                      />
                                                    </div>
                                                    <div
                                                      className="text-center"
                                                      style={{
                                                        color: "initial",
                                                        fontSize: "10px",
                                                      }}
                                                    >
                                                      <p className="mb-0">
                                                        {port?.name?.replace(
                                                          "Ethernet",
                                                          "Eth"
                                                        )}
                                                        &nbsp;
                                                      </p>
                                                    </div>
                                                  </div>
                                                </div>
                                              ))}
                                          </div>
                                        )
                                      )}
                                    </div>

                                    {/* High Speed Ports Row 3 */}
                                    <div
                                      style={{
                                        marginLeft: "66px",
                                        display: "flex",
                                        gap: "24px",
                                      }}
                                    >
                                      {[
                                        [64, 68],
                                        [72, 76],
                                      ].map((portPair, index) => (
                                        <div
                                          key={index}
                                          style={{
                                            display: "flex",
                                            gap: "10px",
                                          }}
                                        >
                                          {portPair.map((portNum) => {
                                            const port = interfaceData.find(
                                              (p) =>
                                                parseInt(
                                                  p.name.replace("Ethernet", "")
                                                ) === portNum
                                            );
                                            return port ? (
                                              <div
                                                key={port.name}
                                                style={{
                                                  width: "35px",
                                                  display: "flex",
                                                  padding: "2px",
                                                  cursor: "pointer",
                                                }}
                                                onClick={() => {
                                                  if (
                                                    port?.isLicensed == true
                                                  ) {
                                                    //dispatch(getInterfaceData(deviceIpAddress));
                                                    setGoldstoneModalProps(
                                                      port
                                                    );
                                                    setModalProps({
                                                      section: deviceVersion,
                                                    });
                                                    setDeviceID(
                                                      deviceIpAddress
                                                    );
                                                    setShowModal(true);
                                                    setDeviceID(
                                                      deviceIpAddress
                                                    );
                                                  } else {
                                                    toast.warning(
                                                      "License Required.",
                                                      {
                                                        autoClose: 1000, // Display for 3 seconds
                                                      }
                                                    );
                                                  }
                                                }}
                                                onMouseEnter={(e) => {
                                                  const rect =
                                                    e.currentTarget.getBoundingClientRect();
                                                  const scrollTop =
                                                    window.pageYOffset ||
                                                    document.documentElement
                                                      .scrollTop;
                                                  const scrollLeft =
                                                    window.pageXOffset ||
                                                    document.documentElement
                                                      .scrollLeft;

                                                  setTooltipContent(
                                                    <div
                                                      style={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        gap: "2px",
                                                      }}
                                                    >
                                                      <div
                                                        style={{
                                                          borderBottom:
                                                            "1px solid rgba(255, 255, 255, 0.1)",
                                                          paddingBottom: "4px",
                                                          marginBottom: "4px",
                                                          fontSize: "12px",
                                                          fontWeight: "bold",
                                                        }}
                                                      >
                                                        {port.name} &nbsp;&nbsp;
                                                        <span
                                                          style={{
                                                            backgroundColor:
                                                              "#737373", // more contrast
                                                            color: "#fafafa", // light text for readability
                                                            padding: "2px 6px",
                                                            borderRadius: "4px",
                                                            fontSize: "10px",
                                                            fontWeight: "bold",
                                                            // border: '1px solid #525252'
                                                          }}
                                                        >
                                                          {port.speed}
                                                        </span>
                                                      </div>

                                                      <div
                                                        style={{
                                                          display: "flex",
                                                          alignItems: "center", // Center align vertically
                                                          justifyContent:
                                                            "center", // Center the status indicators
                                                          gap: "16px", // Space between the two status indicators
                                                        }}
                                                      >
                                                        <StatusLED
                                                          status={
                                                            port.adminStatus
                                                              ? "Up"
                                                              : "Down"
                                                          }
                                                          label="Admin"
                                                        />
                                                        <StatusLED
                                                          status={
                                                            port.operationStatus
                                                          }
                                                          label="Oper"
                                                        />
                                                      </div>
                                                    </div>
                                                  );
                                                  setTooltipPosition({
                                                    x:
                                                      rect.left +
                                                      rect.width / 2 +
                                                      scrollLeft,
                                                    y: rect.top,
                                                  });
                                                }}
                                                onMouseLeave={() => {
                                                  setTooltipContent(null);
                                                  setTooltipPosition(null);
                                                }}
                                              >
                                                <div className="d-flex flex-column align-items-center justify-content-between">
                                                  <div className="d-flex align-items-center justify-content-center">
                                                    <img
                                                      src={
                                                        port?.adminStatus
                                                          ? port?.operationStatus?.toLowerCase() ===
                                                            "up"
                                                            ? PortUP
                                                            : PortRED
                                                          : PortDOWN
                                                      }
                                                      width={45}
                                                      height={45}
                                                      alt={`Port ${port?.operationStatus}`}
                                                    />
                                                  </div>
                                                  <div
                                                    className="text-center"
                                                    style={{
                                                      color: "initial",
                                                      fontSize: "10px",
                                                    }}
                                                  >
                                                    <p className="mb-0">
                                                      {port?.name?.replace(
                                                        "Ethernet",
                                                        "Eth"
                                                      )}
                                                      &nbsp;
                                                    </p>
                                                  </div>
                                                </div>
                                              </div>
                                            ) : null;
                                          })}
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Port Channels */}
                                  <div
                                    style={{
                                      display: "flex",
                                      gap: "20px",
                                      marginTop: "50px",
                                    }}
                                  >
                                    {portChannelData?.map((portchannel) => (
                                      <div
                                        key={portchannel.name}
                                        onClick={() => {
                                          setGoldstoneModalProps(portchannel);
                                          setModalProps({
                                            portchannel,
                                            section: "portchannel",
                                          });
                                          setDeviceID(deviceIpAddress);
                                          setShowModal(true);
                                        }}
                                        style={{ cursor: "pointer" }}
                                        onMouseEnter={(e) => {
                                          const rect =
                                            e.currentTarget.getBoundingClientRect();

                                          setTooltipContent(
                                            <div
                                              style={{
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: "2px",
                                              }}
                                            >
                                              <div
                                                style={{
                                                  borderBottom:
                                                    "1px solid #a3a3a3",
                                                  paddingBottom: "4px",
                                                  marginBottom: "4px",
                                                  fontSize: "12px",
                                                  fontWeight: "bold",
                                                  color: "#262626",
                                                }}
                                              >
                                                {portchannel.name}
                                              </div>

                                              <StatusLED
                                                status={portchannel.adminStatus}
                                                label="Admin"
                                              />

                                              <div
                                                style={{
                                                  marginTop: "4px",
                                                  fontSize: "11px",
                                                  display: "flex",
                                                  gap: "4px",
                                                }}
                                              >
                                                <div
                                                  style={{
                                                    color: "#525252",
                                                    marginBottom: "2px",
                                                  }}
                                                >
                                                  Members:
                                                </div>
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    flexWrap: "wrap",
                                                    gap: "2px",
                                                    color: "#404040",
                                                  }}
                                                >
                                                  {!portchannel.memberPorts ||
                                                  portchannel.memberPorts
                                                    .length === 0
                                                    ? "None"
                                                    : portchannel.memberPorts.map(
                                                        (port, index) => (
                                                          <span key={port}>
                                                            {port.replace(
                                                              "Ethernet",
                                                              ""
                                                            )}
                                                            {index <
                                                            portchannel
                                                              .memberPorts
                                                              .length -
                                                              1
                                                              ? ", "
                                                              : ""}
                                                          </span>
                                                        )
                                                      )}
                                                </div>
                                              </div>
                                            </div>
                                          );
                                          setTooltipPosition({
                                            x: rect.left + rect.width / 2,
                                            y: rect.top, // Remove scroll offset since we're using fixed positioning
                                          });
                                        }}
                                        onMouseLeave={() => {
                                          setTooltipContent(null);
                                          setTooltipPosition(null);
                                        }}
                                      >
                                        <div className="d-flex flex-column align-items-center justify-content-between">
                                          <div className="d-flex align-items-center justify-content-center">
                                            <img
                                              src={
                                                portchannel?.adminStatus?.toLowerCase() ===
                                                "up"
                                                  ? PortUP
                                                  : PortDOWN
                                              }
                                              width={45}
                                              height={45}
                                              alt={`Port ${portchannel?.adminStatus}`}
                                            />
                                          </div>
                                          <div
                                            className="text-center"
                                            style={{
                                              color: "initial",
                                              fontSize: "10px",
                                            }}
                                          >
                                            <p className="mb-0">
                                              {portchannel?.name?.replace(
                                                "PortChannel",
                                                "PC"
                                              )}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : platformName.includes("b6510-48v8c") ||
                            platformName.includes("w6510-48v8c") ? (
                            <div style={{ marginBottom: "30px" }}>
                              <div style={{ position: "relative" }}>
                                {/* Legend Icon */}
                                <div
                                  style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "5px",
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
                                <div style={{ padding: "25px" }}>
                                  {/* First separate ports by speed */}
                                  {(() => {
                                    const regularPorts = interfaceData.filter(
                                      (port) => port.speed !== "100G"
                                    );
                                    const highSpeedPorts = interfaceData.filter(
                                      (port) => port.speed === "100G"
                                    );

                                    // Split regular ports into two rows
                                    const firstRowPorts = regularPorts.slice(
                                      0,
                                      Math.ceil(regularPorts.length / 2)
                                    );
                                    const secondRowPorts = regularPorts.slice(
                                      Math.ceil(regularPorts.length / 2)
                                    );

                                    // Split high speed ports into two groups
                                    const firstRowHighSpeedPorts =
                                      highSpeedPorts.slice(
                                        0,
                                        Math.ceil(highSpeedPorts.length / 2)
                                      );
                                    const secondRowHighSpeedPorts =
                                      highSpeedPorts.slice(
                                        Math.ceil(highSpeedPorts.length / 2)
                                      );

                                    // Group regular ports into sets of 6
                                    const groupPorts = (ports) => {
                                      const groups = [];
                                      for (
                                        let i = 0;
                                        i < ports.length;
                                        i += 6
                                      ) {
                                        groups.push(ports.slice(i, i + 6));
                                      }
                                      return groups;
                                    };

                                    return (
                                      <>
                                        {/* First Row */}
                                        <div
                                          style={{
                                            display: "flex",
                                            gap: "20px",
                                            marginBottom: "40px",
                                            alignItems: "flex-start",
                                          }}
                                        >
                                          {/* Regular Speed Ports Groups */}
                                          {groupPorts(firstRowPorts).map(
                                            (group, groupIndex) => (
                                              <div
                                                key={groupIndex}
                                                style={{
                                                  display: "flex",
                                                  gap: "0px",
                                                }}
                                              >
                                                {group.map((port) => (
                                                  <div
                                                    key={port.name}
                                                    style={{
                                                      width: "35px",
                                                      display: "flex",
                                                      padding: "2px",
                                                      cursor: "pointer",
                                                      opacity: port?.isLicensed
                                                        ? 1
                                                        : 0.2,
                                                    }}
                                                    onClick={() => {
                                                      if (port?.isLicensed) {
                                                        setGoldstoneModalProps(
                                                          port
                                                        );
                                                        setModalProps({
                                                          section:
                                                            deviceVersion,
                                                        });
                                                        setDeviceID(
                                                          deviceIpAddress
                                                        );
                                                        setShowModal(true);
                                                      } else {
                                                        toast.warning(
                                                          "License Required.",
                                                          { autoClose: 1000 }
                                                        );
                                                      }
                                                    }}
                                                    onMouseEnter={(e) => {
                                                      const rect =
                                                        e.currentTarget.getBoundingClientRect();
                                                      setTooltipContent(
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexDirection:
                                                              "column",
                                                            gap: "2px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              borderBottom:
                                                                "1px solid rgba(255, 255, 255, 0.1)",
                                                              paddingBottom:
                                                                "4px",
                                                              marginBottom:
                                                                "4px",
                                                              fontSize: "12px",
                                                              fontWeight:
                                                                "bold",
                                                            }}
                                                          >
                                                            {port.name}{" "}
                                                            &nbsp;&nbsp;
                                                            <span
                                                              style={{
                                                                backgroundColor:
                                                                  "#737373",
                                                                color:
                                                                  "#fafafa",
                                                                padding:
                                                                  "2px 6px",
                                                                borderRadius:
                                                                  "4px",
                                                                fontSize:
                                                                  "10px",
                                                                fontWeight:
                                                                  "bold",
                                                              }}
                                                            >
                                                              {port.speed}
                                                            </span>
                                                          </div>
                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "center",
                                                              justifyContent:
                                                                "center",
                                                              gap: "16px",
                                                            }}
                                                          >
                                                            <StatusLED
                                                              status={
                                                                port.adminStatus
                                                                  ? "Up"
                                                                  : "Down"
                                                              }
                                                              label="Admin"
                                                            />
                                                            <StatusLED
                                                              status={
                                                                port.operationStatus
                                                              }
                                                              label="Oper"
                                                            />
                                                          </div>
                                                        </div>
                                                      );
                                                      setTooltipPosition({
                                                        x:
                                                          rect.left +
                                                          rect.width / 2,
                                                        y: rect.top,
                                                      });
                                                    }}
                                                    onMouseLeave={() => {
                                                      setTooltipContent(null);
                                                      setTooltipPosition(null);
                                                    }}
                                                  >
                                                    <div className="d-flex flex-column align-items-center justify-content-between">
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                        </p>
                                                      </div>
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={35}
                                                        height={35}
                                                        alt={`Port ${port?.operationStatus}`}
                                                        style={{
                                                          transform:
                                                            "rotate(180deg)",
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                ))}
                                              </div>
                                            )
                                          )}

                                          {/* High Speed Ports */}
                                          {firstRowHighSpeedPorts.length >
                                            0 && (
                                            <div
                                              style={{
                                                display: "flex",
                                                gap: "0px",
                                                marginLeft: "40px",
                                              }}
                                            >
                                              {firstRowHighSpeedPorts.map(
                                                (port) => (
                                                  // Same port component structure as above for high speed ports
                                                  <div
                                                    key={port.name}
                                                    style={{
                                                      width: "35px",
                                                      display: "flex",
                                                      padding: "2px",
                                                      cursor: "pointer",
                                                      opacity: port?.isLicensed
                                                        ? 1
                                                        : 0.2,
                                                    }}
                                                    onClick={() => {
                                                      if (port?.isLicensed) {
                                                        setGoldstoneModalProps(
                                                          port
                                                        );
                                                        setModalProps({
                                                          section:
                                                            deviceVersion,
                                                        });
                                                        setDeviceID(
                                                          deviceIpAddress
                                                        );
                                                        setShowModal(true);
                                                      } else {
                                                        toast.warning(
                                                          "License Required.",
                                                          { autoClose: 1000 }
                                                        );
                                                      }
                                                    }}
                                                    onMouseEnter={(e) => {
                                                      const rect =
                                                        e.currentTarget.getBoundingClientRect();
                                                      setTooltipContent(
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexDirection:
                                                              "column",
                                                            gap: "2px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              borderBottom:
                                                                "1px solid rgba(255, 255, 255, 0.1)",
                                                              paddingBottom:
                                                                "4px",
                                                              marginBottom:
                                                                "4px",
                                                              fontSize: "12px",
                                                              fontWeight:
                                                                "bold",
                                                            }}
                                                          >
                                                            {port.name}{" "}
                                                            &nbsp;&nbsp;
                                                            <span
                                                              style={{
                                                                backgroundColor:
                                                                  "#737373",
                                                                color:
                                                                  "#fafafa",
                                                                padding:
                                                                  "2px 6px",
                                                                borderRadius:
                                                                  "4px",
                                                                fontSize:
                                                                  "10px",
                                                                fontWeight:
                                                                  "bold",
                                                              }}
                                                            >
                                                              {port.speed}
                                                            </span>
                                                          </div>
                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "center",
                                                              justifyContent:
                                                                "center",
                                                              gap: "16px",
                                                            }}
                                                          >
                                                            <StatusLED
                                                              status={
                                                                port.adminStatus
                                                                  ? "Up"
                                                                  : "Down"
                                                              }
                                                              label="Admin"
                                                            />
                                                            <StatusLED
                                                              status={
                                                                port.operationStatus
                                                              }
                                                              label="Oper"
                                                            />
                                                          </div>
                                                        </div>
                                                      );
                                                      setTooltipPosition({
                                                        x:
                                                          rect.left +
                                                          rect.width / 2,
                                                        y: rect.top,
                                                      });
                                                    }}
                                                    onMouseLeave={() => {
                                                      setTooltipContent(null);
                                                      setTooltipPosition(null);
                                                    }}
                                                  >
                                                    <div className="d-flex flex-column align-items-center justify-content-between">
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                        </p>
                                                      </div>
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={35}
                                                        height={35}
                                                        alt={`Port ${port?.operationStatus}`}
                                                        style={{
                                                          transform:
                                                            "rotate(180deg)",
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                )
                                              )}
                                            </div>
                                          )}
                                        </div>

                                        {/* Second Row */}
                                        <div
                                          style={{
                                            display: "flex",
                                            gap: "20px",
                                            alignItems: "flex-start",
                                          }}
                                        >
                                          {/* Regular Speed Ports Groups */}
                                          {groupPorts(secondRowPorts).map(
                                            (group, groupIndex) => (
                                              <div
                                                key={groupIndex}
                                                style={{
                                                  display: "flex",
                                                  gap: "0px",
                                                }}
                                              >
                                                {group.map((port) => (
                                                  // Same port component structure but without rotation
                                                  <div
                                                    key={port.name}
                                                    style={{
                                                      width: "35px",
                                                      display: "flex",
                                                      padding: "2px",
                                                      cursor: "pointer",
                                                      opacity: port?.isLicensed
                                                        ? 1
                                                        : 0.2,
                                                    }}
                                                    onClick={() => {
                                                      if (port?.isLicensed) {
                                                        setGoldstoneModalProps(
                                                          port
                                                        );
                                                        setModalProps({
                                                          section:
                                                            deviceVersion,
                                                        });
                                                        setDeviceID(
                                                          deviceIpAddress
                                                        );
                                                        setShowModal(true);
                                                      } else {
                                                        toast.warning(
                                                          "License Required.",
                                                          { autoClose: 1000 }
                                                        );
                                                      }
                                                    }}
                                                    onMouseEnter={(e) => {
                                                      const rect =
                                                        e.currentTarget.getBoundingClientRect();
                                                      setTooltipContent(
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexDirection:
                                                              "column",
                                                            gap: "2px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              borderBottom:
                                                                "1px solid rgba(255, 255, 255, 0.1)",
                                                              paddingBottom:
                                                                "4px",
                                                              marginBottom:
                                                                "4px",
                                                              fontSize: "12px",
                                                              fontWeight:
                                                                "bold",
                                                            }}
                                                          >
                                                            {port.name}{" "}
                                                            &nbsp;&nbsp;
                                                            <span
                                                              style={{
                                                                backgroundColor:
                                                                  "#737373",
                                                                color:
                                                                  "#fafafa",
                                                                padding:
                                                                  "2px 6px",
                                                                borderRadius:
                                                                  "4px",
                                                                fontSize:
                                                                  "10px",
                                                                fontWeight:
                                                                  "bold",
                                                              }}
                                                            >
                                                              {port.speed}
                                                            </span>
                                                          </div>
                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "center",
                                                              justifyContent:
                                                                "center",
                                                              gap: "16px",
                                                            }}
                                                          >
                                                            <StatusLED
                                                              status={
                                                                port.adminStatus
                                                                  ? "Up"
                                                                  : "Down"
                                                              }
                                                              label="Admin"
                                                            />
                                                            <StatusLED
                                                              status={
                                                                port.operationStatus
                                                              }
                                                              label="Oper"
                                                            />
                                                          </div>
                                                        </div>
                                                      );
                                                      setTooltipPosition({
                                                        x:
                                                          rect.left +
                                                          rect.width / 2,
                                                        y: rect.top,
                                                      });
                                                    }}
                                                    onMouseLeave={() => {
                                                      setTooltipContent(null);
                                                      setTooltipPosition(null);
                                                    }}
                                                  >
                                                    <div className="d-flex flex-column align-items-center justify-content-between">
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={35}
                                                        height={35}
                                                        alt={`Port ${port?.operationStatus}`}
                                                      />
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                        </p>
                                                      </div>
                                                    </div>
                                                  </div>
                                                ))}
                                              </div>
                                            )
                                          )}

                                          {/* High Speed Ports */}
                                          {secondRowHighSpeedPorts.length >
                                            0 && (
                                            <div
                                              style={{
                                                display: "flex",
                                                gap: "0px",
                                                marginLeft: "40px",
                                              }}
                                            >
                                              {secondRowHighSpeedPorts.map(
                                                (port) => (
                                                  // Same port component structure as above for high speed ports
                                                  <div
                                                    key={port.name}
                                                    style={{
                                                      width: "35px",
                                                      display: "flex",
                                                      padding: "2px",
                                                      cursor: "pointer",
                                                      opacity: port?.isLicensed
                                                        ? 1
                                                        : 0.2,
                                                    }}
                                                    onClick={() => {
                                                      if (port?.isLicensed) {
                                                        setGoldstoneModalProps(
                                                          port
                                                        );
                                                        setModalProps({
                                                          section:
                                                            deviceVersion,
                                                        });
                                                        setDeviceID(
                                                          deviceIpAddress
                                                        );
                                                        setShowModal(true);
                                                      } else {
                                                        toast.warning(
                                                          "License Required.",
                                                          { autoClose: 1000 }
                                                        );
                                                      }
                                                    }}
                                                    onMouseEnter={(e) => {
                                                      const rect =
                                                        e.currentTarget.getBoundingClientRect();
                                                      setTooltipContent(
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexDirection:
                                                              "column",
                                                            gap: "2px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              borderBottom:
                                                                "1px solid rgba(255, 255, 255, 0.1)",
                                                              paddingBottom:
                                                                "4px",
                                                              marginBottom:
                                                                "4px",
                                                              fontSize: "12px",
                                                              fontWeight:
                                                                "bold",
                                                            }}
                                                          >
                                                            {port.name}{" "}
                                                            &nbsp;&nbsp;
                                                            <span
                                                              style={{
                                                                backgroundColor:
                                                                  "#737373",
                                                                color:
                                                                  "#fafafa",
                                                                padding:
                                                                  "2px 6px",
                                                                borderRadius:
                                                                  "4px",
                                                                fontSize:
                                                                  "10px",
                                                                fontWeight:
                                                                  "bold",
                                                              }}
                                                            >
                                                              {port.speed}
                                                            </span>
                                                          </div>
                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "center",
                                                              justifyContent:
                                                                "center",
                                                              gap: "16px",
                                                            }}
                                                          >
                                                            <StatusLED
                                                              status={
                                                                port.adminStatus
                                                                  ? "Up"
                                                                  : "Down"
                                                              }
                                                              label="Admin"
                                                            />
                                                            <StatusLED
                                                              status={
                                                                port.operationStatus
                                                              }
                                                              label="Oper"
                                                            />
                                                          </div>
                                                        </div>
                                                      );
                                                      setTooltipPosition({
                                                        x:
                                                          rect.left +
                                                          rect.width / 2,
                                                        y: rect.top,
                                                      });
                                                    }}
                                                    onMouseLeave={() => {
                                                      setTooltipContent(null);
                                                      setTooltipPosition(null);
                                                    }}
                                                  >
                                                    <div className="d-flex flex-column align-items-center justify-content-between">
                                                      <img
                                                        src={
                                                          port?.adminStatus
                                                            ? port?.operationStatus?.toLowerCase() ===
                                                              "up"
                                                              ? PortUP
                                                              : PortRED
                                                            : PortDOWN
                                                        }
                                                        width={35}
                                                        height={35}
                                                        alt={`Port ${port?.operationStatus}`}
                                                      />
                                                      <div
                                                        className="text-center"
                                                        style={{
                                                          color: "initial",
                                                          fontSize: "10px",
                                                        }}
                                                      >
                                                        <p className="mb-0">
                                                          {port?.name?.replace(
                                                            "Ethernet",
                                                            "Eth"
                                                          )}
                                                        </p>
                                                      </div>
                                                    </div>
                                                  </div>
                                                )
                                              )}
                                            </div>
                                          )}
                                        </div>

                                        {/* Port Channels */}
                                        <div
                                          style={{
                                            display: "flex",
                                            gap: "20px",
                                            marginTop: "50px",
                                          }}
                                        >
                                          {portChannelData?.map(
                                            (portchannel) => (
                                              <div
                                                key={portchannel.name}
                                                onClick={() => {
                                                  setGoldstoneModalProps(
                                                    portchannel
                                                  );
                                                  setModalProps({
                                                    portchannel,
                                                    section: "portchannel",
                                                  });
                                                  setDeviceID(deviceIpAddress);
                                                  setShowModal(true);
                                                }}
                                                style={{ cursor: "pointer" }}
                                                onMouseEnter={(e) => {
                                                  const rect =
                                                    e.currentTarget.getBoundingClientRect();

                                                  setTooltipContent(
                                                    <div
                                                      style={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        gap: "2px",
                                                      }}
                                                    >
                                                      <div
                                                        style={{
                                                          borderBottom:
                                                            "1px solid #a3a3a3",
                                                          paddingBottom: "4px",
                                                          marginBottom: "4px",
                                                          fontSize: "12px",
                                                          fontWeight: "bold",
                                                          color: "#262626",
                                                        }}
                                                      >
                                                        {portchannel.name}
                                                      </div>

                                                      <StatusLED
                                                        status={
                                                          portchannel.adminStatus
                                                        }
                                                        label="Admin"
                                                      />

                                                      <div
                                                        style={{
                                                          marginTop: "4px",
                                                          fontSize: "11px",
                                                          display: "flex",
                                                          gap: "4px",
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            color: "#525252",
                                                            marginBottom: "2px",
                                                          }}
                                                        >
                                                          Members:
                                                        </div>
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexWrap: "wrap",
                                                            gap: "2px",
                                                            color: "#404040",
                                                          }}
                                                        >
                                                          {!portchannel.memberPorts ||
                                                          portchannel
                                                            .memberPorts
                                                            .length === 0
                                                            ? "None"
                                                            : portchannel.memberPorts.map(
                                                                (
                                                                  port,
                                                                  index
                                                                ) => (
                                                                  <span
                                                                    key={port}
                                                                  >
                                                                    {port.replace(
                                                                      "Ethernet",
                                                                      ""
                                                                    )}
                                                                    {index <
                                                                    portchannel
                                                                      .memberPorts
                                                                      .length -
                                                                      1
                                                                      ? ", "
                                                                      : ""}
                                                                  </span>
                                                                )
                                                              )}
                                                        </div>
                                                      </div>
                                                    </div>
                                                  );
                                                  setTooltipPosition({
                                                    x:
                                                      rect.left +
                                                      rect.width / 2,
                                                    y: rect.top, // Remove scroll offset since we're using fixed positioning
                                                  });
                                                }}
                                                onMouseLeave={() => {
                                                  setTooltipContent(null);
                                                  setTooltipPosition(null);
                                                }}
                                              >
                                                <div className="d-flex flex-column align-items-center justify-content-between">
                                                  <div className="d-flex align-items-center justify-content-center">
                                                    <img
                                                      src={
                                                        portchannel?.adminStatus?.toLowerCase() ===
                                                        "up"
                                                          ? PortUP
                                                          : PortDOWN
                                                      }
                                                      width={35}
                                                      height={35}
                                                      alt={`Port ${portchannel?.adminStatus}`}
                                                    />
                                                  </div>
                                                  <div
                                                    className="text-center"
                                                    style={{
                                                      color: "initial",
                                                      fontSize: "10px",
                                                    }}
                                                  >
                                                    <p className="mb-0">
                                                      {portchannel?.name?.replace(
                                                        "PortChannel",
                                                        "PC"
                                                      )}
                                                    </p>
                                                  </div>
                                                </div>
                                              </div>
                                            )
                                          )}
                                        </div>
                                      </>
                                    );
                                  })()}
                                </div>
                              </div>
                            </div>
                          ) : platformName.includes("as5835_54x") ? (
                            <div style={{ marginBottom: "30px" }}>
                              <div style={{ position: "relative" }}>
                                {/* Legend Icon */}
                                <div
                                  style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "5px",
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
                                <div style={{ padding: "25px" }}>
                                  {(() => {
                                    // Separate ports by speed
                                    const regularPorts = interfaceData
                                      .filter((port) => port.speed !== "100G")
                                      .sort(
                                        (a, b) =>
                                          parseInt(
                                            a.name.replace("Ethernet", "")
                                          ) -
                                          parseInt(
                                            b.name.replace("Ethernet", "")
                                          )
                                      );

                                    const highSpeedPorts = interfaceData
                                      .filter((port) => port.speed === "100G")
                                      .sort(
                                        (a, b) =>
                                          parseInt(
                                            a.name.replace("Ethernet", "")
                                          ) -
                                          parseInt(
                                            b.name.replace("Ethernet", "")
                                          )
                                      );

                                    // Split regular ports into three rows of 8 ports each
                                    const splitIntoGroups = (
                                      ports,
                                      groupSize = 8
                                    ) => {
                                      const groups = [];
                                      for (
                                        let i = 0;
                                        i < ports.length;
                                        i += groupSize
                                      ) {
                                        groups.push(
                                          ports.slice(i, i + groupSize)
                                        );
                                      }
                                      return groups;
                                    };

                                    // Split regular ports into groups
                                    const firstRowGroups = splitIntoGroups(
                                      regularPorts.slice(0, 24),
                                      8
                                    );
                                    const secondRowGroups = splitIntoGroups(
                                      regularPorts.slice(24),
                                      8
                                    );

                                    // Split high speed ports into groups of 2
                                    const highSpeedGroups = splitIntoGroups(
                                      highSpeedPorts,
                                      2
                                    );

                                    const renderPortGroup = (
                                      ports,
                                      isTopRow = true
                                    ) => (
                                      <div
                                        style={{ display: "flex", gap: "3px" }}
                                      >
                                        {ports.map((port) => (
                                          <div
                                            key={port.name}
                                            style={{
                                              width: "35px",
                                              display: "flex",
                                              padding: "2px",
                                              cursor: "pointer",
                                              opacity: port?.isLicensed
                                                ? 1
                                                : 0.2,
                                            }}
                                            onClick={() => {
                                              if (port?.isLicensed) {
                                                setGoldstoneModalProps(port);
                                                setModalProps({
                                                  section: deviceVersion,
                                                });
                                                setDeviceID(deviceIpAddress);
                                                setShowModal(true);
                                              } else {
                                                toast.warning(
                                                  "License Required.",
                                                  { autoClose: 1000 }
                                                );
                                              }
                                            }}
                                            onMouseEnter={(e) => {
                                              const rect =
                                                e.currentTarget.getBoundingClientRect();
                                              setTooltipContent(
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: "2px",
                                                  }}
                                                >
                                                  <div
                                                    style={{
                                                      borderBottom:
                                                        "1px solid rgba(255, 255, 255, 0.1)",
                                                      paddingBottom: "4px",
                                                      marginBottom: "4px",
                                                      fontSize: "12px",
                                                      fontWeight: "bold",
                                                    }}
                                                  >
                                                    {port.name} &nbsp;&nbsp;
                                                    <span
                                                      style={{
                                                        backgroundColor:
                                                          "#737373",
                                                        color: "#fafafa",
                                                        padding: "2px 6px",
                                                        borderRadius: "4px",
                                                        fontSize: "10px",
                                                        fontWeight: "bold",
                                                      }}
                                                    >
                                                      {port.speed}
                                                    </span>
                                                  </div>
                                                  <div
                                                    style={{
                                                      display: "flex",
                                                      alignItems: "center",
                                                      justifyContent: "center",
                                                      gap: "16px",
                                                    }}
                                                  >
                                                    <StatusLED
                                                      status={
                                                        port.adminStatus
                                                          ? "Up"
                                                          : "Down"
                                                      }
                                                      label="Admin"
                                                    />
                                                    <StatusLED
                                                      status={
                                                        port.operationStatus
                                                      }
                                                      label="Oper"
                                                    />
                                                  </div>
                                                </div>
                                              );
                                              setTooltipPosition({
                                                x: rect.left + rect.width / 2,
                                                y: rect.top,
                                              });
                                            }}
                                            onMouseLeave={() => {
                                              setTooltipContent(null);
                                              setTooltipPosition(null);
                                            }}
                                          >
                                            <div className="d-flex flex-column align-items-center justify-content-between">
                                              {isTopRow && (
                                                <div
                                                  className="text-center"
                                                  style={{
                                                    color: "initial",
                                                    fontSize: "10px",
                                                  }}
                                                >
                                                  <p className="mb-0">
                                                    {port?.name?.replace(
                                                      "Ethernet",
                                                      "Eth"
                                                    )}
                                                  </p>
                                                </div>
                                              )}
                                              <img
                                                src={
                                                  port?.adminStatus
                                                    ? port?.operationStatus?.toLowerCase() ===
                                                      "up"
                                                      ? PortUP
                                                      : PortRED
                                                    : PortDOWN
                                                }
                                                width={38}
                                                height={38}
                                                alt={`Port ${port?.operationStatus}`}
                                                style={
                                                  isTopRow
                                                    ? {
                                                        transform:
                                                          "rotate(180deg)",
                                                      }
                                                    : {}
                                                }
                                              />
                                              {!isTopRow && (
                                                <div
                                                  className="text-center"
                                                  style={{
                                                    color: "initial",
                                                    fontSize: "10px",
                                                  }}
                                                >
                                                  <p className="mb-0">
                                                    {port?.name?.replace(
                                                      "Ethernet",
                                                      "Eth"
                                                    )}
                                                  </p>
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    );

                                    return (
                                      <div style={{ position: "relative" }}>
                                        <div
                                          style={{
                                            display: "flex",
                                            justifyContent: "flex-start",
                                          }}
                                        >
                                          {/* Regular Ports Container */}
                                          <div
                                            style={{
                                              display: "flex",
                                              flexDirection: "column",
                                              gap: "40px",
                                            }}
                                          >
                                            {/* First Row Regular Ports */}
                                            <div
                                              style={{
                                                display: "flex",
                                                gap: "40px",
                                                alignItems: "flex-start",
                                              }}
                                            >
                                              {firstRowGroups.map(
                                                (group, index) => (
                                                  <React.Fragment key={index}>
                                                    {renderPortGroup(
                                                      group,
                                                      true
                                                    )}
                                                  </React.Fragment>
                                                )
                                              )}
                                            </div>

                                            {/* Second Row Regular Ports */}
                                            <div
                                              style={{
                                                display: "flex",
                                                gap: "40px",
                                                alignItems: "flex-start",
                                              }}
                                            >
                                              {secondRowGroups.map(
                                                (group, index) => (
                                                  <React.Fragment key={index}>
                                                    {renderPortGroup(
                                                      group,
                                                      false
                                                    )}
                                                  </React.Fragment>
                                                )
                                              )}
                                            </div>
                                          </div>

                                          {/* High Speed Ports Column */}
                                          <div
                                            style={{
                                              display: "flex",
                                              flexDirection: "column",
                                              gap: "40px",
                                              marginLeft: "40px",
                                            }}
                                          >
                                            {/* First Row High Speed Ports */}
                                            {highSpeedGroups[0] &&
                                              renderPortGroup(
                                                highSpeedGroups[0],
                                                true
                                              )}

                                            {/* Second Row High Speed Ports */}
                                            {highSpeedGroups[1] &&
                                              renderPortGroup(
                                                highSpeedGroups[1],
                                                false
                                              )}

                                            {/* Third Row High Speed Ports */}
                                            {highSpeedGroups[2] &&
                                              renderPortGroup(
                                                highSpeedGroups[2],
                                                false
                                              )}
                                          </div>
                                        </div>
                                        {/* Port Channels */}
                                        <div
                                          style={{
                                            display: "flex",
                                            gap: "20px",
                                            marginTop: "50px",
                                          }}
                                        >
                                          {portChannelData?.map(
                                            (portchannel) => (
                                              <div
                                                key={portchannel.name}
                                                onClick={() => {
                                                  setGoldstoneModalProps(
                                                    portchannel
                                                  );
                                                  setModalProps({
                                                    portchannel,
                                                    section: "portchannel",
                                                  });
                                                  setDeviceID(deviceIpAddress);
                                                  setShowModal(true);
                                                }}
                                                style={{ cursor: "pointer" }}
                                                onMouseEnter={(e) => {
                                                  const rect =
                                                    e.currentTarget.getBoundingClientRect();

                                                  setTooltipContent(
                                                    <div
                                                      style={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        gap: "2px",
                                                      }}
                                                    >
                                                      <div
                                                        style={{
                                                          borderBottom:
                                                            "1px solid #a3a3a3",
                                                          paddingBottom: "4px",
                                                          marginBottom: "4px",
                                                          fontSize: "12px",
                                                          fontWeight: "bold",
                                                          color: "#262626",
                                                        }}
                                                      >
                                                        {portchannel.name}
                                                      </div>

                                                      <StatusLED
                                                        status={
                                                          portchannel.adminStatus
                                                        }
                                                        label="Admin"
                                                      />

                                                      <div
                                                        style={{
                                                          marginTop: "4px",
                                                          fontSize: "11px",
                                                          display: "flex",
                                                          gap: "4px",
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            color: "#525252",
                                                            marginBottom: "2px",
                                                          }}
                                                        >
                                                          Members:
                                                        </div>
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            flexWrap: "wrap",
                                                            gap: "2px",
                                                            color: "#404040",
                                                          }}
                                                        >
                                                          {!portchannel.memberPorts ||
                                                          portchannel
                                                            .memberPorts
                                                            .length === 0
                                                            ? "None"
                                                            : portchannel.memberPorts.map(
                                                                (
                                                                  port,
                                                                  index
                                                                ) => (
                                                                  <span
                                                                    key={port}
                                                                  >
                                                                    {port.replace(
                                                                      "Ethernet",
                                                                      ""
                                                                    )}
                                                                    {index <
                                                                    portchannel
                                                                      .memberPorts
                                                                      .length -
                                                                      1
                                                                      ? ", "
                                                                      : ""}
                                                                  </span>
                                                                )
                                                              )}
                                                        </div>
                                                      </div>
                                                    </div>
                                                  );
                                                  setTooltipPosition({
                                                    x:
                                                      rect.left +
                                                      rect.width / 2,
                                                    y: rect.top, // Remove scroll offset since we're using fixed positioning
                                                  });
                                                }}
                                                onMouseLeave={() => {
                                                  setTooltipContent(null);
                                                  setTooltipPosition(null);
                                                }}
                                              >
                                                <div className="d-flex flex-column align-items-center justify-content-between">
                                                  <div className="d-flex align-items-center justify-content-center">
                                                    <img
                                                      src={
                                                        portchannel?.adminStatus?.toLowerCase() ===
                                                        "up"
                                                          ? PortUP
                                                          : PortDOWN
                                                      }
                                                      width={35}
                                                      height={35}
                                                      alt={`Port ${portchannel?.adminStatus}`}
                                                    />
                                                  </div>
                                                  <div
                                                    className="text-center"
                                                    style={{
                                                      color: "initial",
                                                      fontSize: "10px",
                                                    }}
                                                  >
                                                    <p className="mb-0">
                                                      {portchannel?.name?.replace(
                                                        "PortChannel",
                                                        "PC"
                                                      )}
                                                    </p>
                                                  </div>
                                                </div>
                                              </div>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })()}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div>Unsupported platform layout</div>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            </CardBody>
          </Card>

          <TrafficChart deviceId={deviceIpAddress} />

          <div className="mb-12">
            <>
              {!NoInterface && (
                // <Row>
                //   <Col lg={6}>
                //     <Card className="border border-3 rounded-3">
                //       <CardHeader>
                //         <div className="d-flex justify-content-between">
                //           <span className="card-title mb-0">
                //             Interface OperationStatus{" "}
                //             <i
                //               className="ri-information-line"
                //               id="hardwareDistribution"
                //             ></i>
                //           </span>
                //         </div>
                //       </CardHeader>
                //       <CardBody className="d-flex justify-content-center align-items-center">
                //         {InterfaceDataLoading ? (
                //           <Placeholder animation="glow">
                //             <Placeholder className="rounded-circle" style={{height: '200px', width: '200px'}} />
                //           </Placeholder>
                //         ) : (
                //           <SimplePie
                //             dataColors='["--vz-success", "--vz-danger"]'
                //             label={["Up", "Down"]}
                //             value={[upCount, downCount]}
                //           />
                //         )}
                //       </CardBody>
                //       <UncontrolledTooltip
                //         placement="bottom"
                //         target="hardwareDistribution"
                //         innerClassName="tooltip-style"
                //       >
                //         Interface Status
                //       </UncontrolledTooltip>
                //     </Card>
                //   </Col>

                //   <Col lg={6}>
                //     <Card className="border border-3 rounded-3">
                //       <CardHeader>
                //         <div className="d-flex justify-content-between">
                //           <span className="card-title mb-0">
                //             Speed Distribution{" "}
                //             <i
                //               className="ri-information-line"
                //               id="speedDistribution"
                //             ></i>
                //           </span>
                //         </div>
                //       </CardHeader>
                //       <CardBody className="d-flex justify-content-center align-items-center">
                //         {InterfaceDataLoading ? (
                //           <Placeholder animation="glow">
                //             <Placeholder className="rounded-circle" style={{ height: '200px', width: '200px' }} />
                //           </Placeholder>
                //         ) : hasSpeedCounts ? (
                //           <SimplePie
                //             dataColors='["--vz-info", "--vz-success", "--vz-warning", "--vz-danger"]'
                //             label={Object.keys(speedCounts)}
                //             value={Object.values(speedCounts)}
                //           />
                //         ) : (
                //           <p>No data available</p>
                //         )}
                //       </CardBody>
                //       <UncontrolledTooltip
                //         placement="bottom"
                //         target="speedDistribution"
                //         innerClassName="tooltip-style"
                //       >
                //         Distribution of hardware speeds
                //       </UncontrolledTooltip>
                //     </Card>
                //   </Col>
                // </Row>
                <Row>
                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Interface OperationStatus{" "}
                            <i
                              className="ri-information-line"
                              id="hardwareDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        {InterfaceDataLoading ? (
                          <Placeholder animation="glow">
                            <Placeholder
                              className="rounded-circle"
                              style={{ height: "200px", width: "200px" }}
                            />
                          </Placeholder>
                        ) : (
                          <ReactApexChart
                            options={{
                              chart: {
                                height: 250,
                                type: "pie",
                                toolbar: { show: false },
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
                              dataLabels: { enabled: false },
                              stroke: { width: 0 },
                              tooltip: {
                                y: {
                                  formatter: function (value) {
                                    return value;
                                  },
                                },
                              },
                            }}
                            series={[upCount, downCount]}
                            type="pie"
                            height={250}
                          />
                        )}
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
                              className="ri-information-line"
                              id="speedDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        {InterfaceDataLoading ? (
                          <Placeholder animation="glow">
                            <Placeholder
                              className="rounded-circle"
                              style={{ height: "200px", width: "200px" }}
                            />
                          </Placeholder>
                        ) : hasSpeedCounts ? (
                          <ReactApexChart
                            options={{
                              chart: {
                                height: 250,
                                type: "pie",
                                toolbar: { show: false },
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
                              dataLabels: { enabled: false },
                              stroke: { width: 0 },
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
                        ) : (
                          <p>No data available</p>
                        )}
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
      <div>
        <></>

        <>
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
