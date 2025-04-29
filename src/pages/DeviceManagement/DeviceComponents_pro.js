import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Button,
} from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import classnames from "classnames";
import Peripherals from "./Pro/Peripherals/Peripherals";
import OpticalMonitoring from "./Pro/opticalMonitoring";
import { useParams } from "react-router-dom";
import DeviceSetting from "./DeviceSetting";
import GRE from "./Pro/Interfaces/GRE/GRE";
import { isEmpty } from "lodash";
import { useSelector, useDispatch } from "react-redux";
import { getUserData } from "../../store/user/action";
import SyslogyLogs_logs from "./Pro/syslog_logs";
import SyslogyLogs_alarms from "./Pro/syslogs_alarms";
import AlarmsCongifTab from "./Pro/Alarmsconfig/Alarm_Form_Table";
import ElagIndex from "./Pro/Interfaces/Elag/Elagindex";
import SNMPCommunity from "./Pro/SNMP/snmpindex";
import UserMGNT from "./Pro/UserMGNT";
import SNMPTrap from "./Pro/snmptrap";
import Upgrade from "./Pro/Upgrade";
import RouteEMS from "./Pro/RouteEMS";
import MgmtIP from "./Pro/MgmtIP";
import SoftwareLicense from "./Pro/SoftwareLicense";
import Statistics from "./Pro/Sflow";
import Netflow from "./Pro/Netflow";
import PocketBrockerMaplist from "../DeviceManagement/Pro/PacketProker";
import Interface from "../DeviceManagement/Pro/Interface";
import Interfaces from "../DeviceManagement/Pro/Interfaces";
import Flowregex from "../DeviceManagement/Pro/Flowregex";
import Flow from "./Pro/Interfaces/Flow/flow";
import IngressGroupIndex from "./Pro/Interfaces/IngressGroup/IngressGroupIndex";
import InterfaceIndex from "./Pro/Interface/InterfaceIndex";
import SystemInformation from "./Pro/Overview/SystemInformation";
import TCPIPIndex from "./Pro/Interfaces/TCPIP_Stack/TCPIPIndex";
import IPReass from "./Pro/Interfaces/IPReassembly/IPReass";
import SIP from "./Pro/Interfaces/SIP/SIP";
import GTPV2Index from "./Pro/Interfaces/GTPV2/gtpv2Index";
import TCPReassIndex from "./Pro/Interfaces/TCP_Reass/TCPReassIndex";
import Sfrestmen from "./Pro/Overview/Sfrestmen";
import TCP_ENCPindex from "./Pro/Interfaces/TCPENCAP/TCP_ENCPindex";
import HWDPDK from "./Pro/Interfaces/HWDPDK/HWDPDK";
import HTTPIndex from "./Pro/Interfaces/HTTP/HTTPIndex";
import PacketBroker from "../DeviceManagement/Pro/PacketProker";
import SysDebug from "./Pro/Interfaces/MemCheck/sysdebug";
import {
  DOMAIN,
  PORT_8081,
  PROTOCOL,
  CLEAR_ALL_SYSTEM_CONFIG,
} from "../../helpers/url_helper";
import axios from "axios";
import {
  deviceComponentStyles,
  buttonStyles,
  modalStyles,
} from "./Pro/CommonStyle";
import SystemLogs from "./Pro/Overview/SystemLogs";
import DNSIndex from "./Pro/DNS/DNSIndex";
import SystemSlot from "./Pro/Overview/SystemSlot";
import SystemMode from "./Pro/Overview/Systemmode";
import License from "./Pro/Interfaces/License/license";
import License_slot_mode from "./Pro/Overview/license_slot_mode";
import Sfcfg from "./Pro/Overview/sfcfg";
import NOSInformation from "./Pro/Overview/NOSInformation";
import VppBasetime from "./Pro/Overview/Vppbasetime";
import { useDeviceManagement } from "./Context/DeviceManagementContext";
import SftmIndex from "./Pro/SF_TM/SftmIndex";
import LoadBalance from "./Pro/LoadBalance/Action";

const DeviceComponents_pro = (props) => {
  const {
    arrowNavTab,
    setarrowNavTab,
    deviceSettingModal,
    setDeviceSettingModal,
    clearConfigModal,
    setClearConfigModal,
    devices,
    setDevices,
    systemSubTab,
    setSystemSubTab,
    networkSubTab,
    setNetworkSubTab,
    trafficSubTab,
    setTrafficSubTab,
    securitySubTab,
    setSecuritySubTab,
    diagnosticsSubTab,
    setDiagnosticsSubTab,
    troubleshootSubTab,
    setTroubleshootSubTab,
    deviceStatus,
    setDeviceStatus,
    clearingConfig,
    setClearingConfig,
    hostname,
    setHostname,
    isAdmin,
    applicationSubTab,
    setApplicationSubTab,
  } = useDeviceManagement();
  const dispatch = useDispatch();
  const deviceId = useParams().id;
  const deviceName = useParams().osVersion;
  const handleClearConfig = async () => {
    const toastId = toast.loading("Clearing all configurations...", {
      pauseOnFocusLoss: false,
    });
    setClearingConfig(true);

    try {
      const response = await axios.post(CLEAR_ALL_SYSTEM_CONFIG, {
        deviceId: deviceId,
      });

      if (response?.statusCode === 200) {
        toast.update(toastId, {
          render: "Successfully cleared all configurations",
          type: "success",
          isLoading: false,
          autoClose: 3000,
          pauseOnFocusLoss: false,
        });
      } else {
        toast.update(toastId, {
          render: response?.message || "Failed to clear configurations",
          type: "error",
          isLoading: false,
          autoClose: 3000,
          pauseOnFocusLoss: false,
        });
      }
    } catch (error) {
      toast.update(toastId, {
        render: "Error clearing configurations",
        type: "error",
        isLoading: false,
        autoClose: 3000,
        pauseOnFocusLoss: false,
      });
    } finally {
      setClearingConfig(false);
      setClearConfigModal(false);
    }
  };

  useEffect(() => {
    let title = "MV-NMS";

    // Main tab titles
    switch (arrowNavTab) {
      case "overview":
        title += " | Overview";
        break;

      case "system":
        switch (systemSubTab) {
          case "overview":
            title += " |  Information";
            break;
          case "peripherals":
            title += " | Peripherals";
            break;
          case "license":
            title += " | License";
            break;
          case "basic":
            title += " | Basic CFG";
            break;
          case "sfcfg":
            title += " | SFCFG";
            break;
          case "syslog":
            title += " | SysLogs";
            break;
          case "snmp":
            title += " | SNMP";
            break;
          case "sysdebug":
            title += " | System Debug";
            break;
          case "sfrestmen":
            title += " | SF Rest Memory";
            break;
          case "settings":
            title += " | Settings";
            break;
          case "nosinformation":
            title += " | NOS Information";
            break;
          default:
            title += " | System";
            break;
        }
        break;

      case "network":
        switch (networkSubTab) {
          case "interfaceconfig":
            title += " | Interface";
            break;
          case "elag":
            title += " | ELAG";
            break;
          case "tcpipstack":
            title += " | TCP/IP Stack";
            break;
          case "ipreassembly":
            title += " | IP Reassembly";
            break;
          case "ingressgroup":
            title += " | Ingress Group";
            break;
          case "gtp":
            title += " | GTP";
            break;
          case "sip":
            title += " | SIP";
            break;
          case "gre":
            title += " | GRE";
            break;
          case "sf_tm":
            title += " | SF TM";
            break;
          default:
            title += " | Network";
            break;
        }
        break;

      case "traffic":
        switch (trafficSubTab) {
          case "netflow":
            title += " | NetFlow";
            break;
          case "sflow":
            title += " | SFlow";
            break;
          case "flow":
            title += " | Flow";
            break;
          case "tcpreass":
            title += " | TCP Reassembly";
            break;
          case "flowregex":
            title += " | Flow Regex";
            break;
          case "packetBroker":
            title += " | ACL";
            break;
          case "loadbalance":
            title += " | Action";
            break;
          default:
            title += " | Traffic";
            break;
        }
        break;

      case "security":
        switch (securitySubTab) {
          case "tcpencap":
            title += " | TCP Encapsulation";
            break;
          default:
            title += " | Security";
            break;
        }
        break;

      case "diagnostics":
        switch (diagnosticsSubTab) {
          case "hwdpsk":
            title += " | HW-DPDK";
            break;
          default:
            title += " | Diagnostics";
            break;
        }
        break;

      case "application":
        switch (applicationSubTab) {
          case "dns":
            title += " | DNS";
            break;
          case "http":
            title += " | HTTP";
            break;
          default:
            title += " | Application";
            break;
        }
        break;

      case "2": // Optical Monitor tab
        title += " | Optical Monitor";
        break;

      default:
        title += " | Device Management";
    }
    document.title = title;
  }, [
    arrowNavTab,
    systemSubTab,
    networkSubTab,
    trafficSubTab,
    securitySubTab,
    diagnosticsSubTab,
    applicationSubTab,
  ]);

  useEffect(() => {
    const fetchDeviceStatus = async () => {
      try {
        const requestBody = {
          pageNo: 1,
          pageSize: 10,
          sortBy: "deviceId",
          sortOrder: "ASC",
          deviceId: deviceId,
        };

        const response = await axios.post(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
          requestBody
        );

        // Find the device in the response
        const device = response?.deviceListResponseDTO?.find(
          (device) => device.deviceId === deviceId
        );
        setHostname(device?.systemInfo?.host_name || "");
        setDeviceStatus(device?.status?.toLowerCase() || "unreachable");
      } catch (error) {
        console.error("Error fetching device status:", error);
        setDeviceStatus("unreachable");
      }
    };

    // Initial fetch
    fetchDeviceStatus();

    // Poll every 30 seconds
    const intervalId = setInterval(fetchDeviceStatus, 30000);

    return () => clearInterval(intervalId);
  }, [deviceId]);

  const arrowNavToggle = (tab) => {
    if (arrowNavTab !== tab) {
      setarrowNavTab(tab);
    }
  };

  useEffect(() => {
    dispatch(getUserData());
  }, [dispatch]);

  const { user } = useSelector((state) => ({
    user: state.Profile.user,
  }));

  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }
    }
  }, [user]);

  const currentDevice = devices.find((device) => device.deviceId === deviceId);
  const hidePacketBroker =
    currentDevice && currentDevice.osVersion === "goldstone";
  return (
    <>
      <ToastContainer
        autoClose={3000}
        pauseOnFocusLoss={false}
        pauseOnHover={true}
        position="top-right"
        stacked
      />
      <Container fluid style={deviceComponentStyles.container}>
        <div style={deviceComponentStyles.tabContainer}>
          <div style={deviceComponentStyles.tabWrapper}>
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-inline-flex align-items-center">
                <span
                  id="statusDot"
                  style={{
                    ...deviceComponentStyles.statusDot,
                    backgroundColor:
                      deviceStatus === "reachable" ? "#0ab39c" : "#f06548",
                  }}
                />
                <span className="fw-medium">
                  {deviceId}
                  {hostname !== undefined &&
                    hostname !== null &&
                    hostname !== "" && (
                      <span>
                        &nbsp;
                        <span style={deviceComponentStyles.separator}> | </span>
                        &nbsp;
                        {hostname}
                      </span>
                    )}
                </span>
              </div>
            </div>
          </div>
        </div>
        <Row>
          <Col xxl={12} style={deviceComponentStyles.mainColumn}>
            <Card>
              <CardBody>
                <Nav className="nav nav-pills arrow-navtabs nav-success bg-light mb-3">
                  <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "overview" &&
                          deviceComponentStyles.activeNavLink),
                      }}
                      onClick={() => arrowNavToggle("overview")}
                    >
                      Overview
                    </NavLink>
                  </NavItem>

                  {/* System tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "system" &&
                          deviceComponentStyles.activeNavLink),
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("system")}
                    >
                      System
                    </NavLink>
                  </NavItem>
                  {/* Network tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "network" &&
                          deviceComponentStyles.activeNavLink),
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("network")}
                    >
                      Network
                    </NavLink>
                  </NavItem>
                  {/* Traffic tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "traffic" &&
                          deviceComponentStyles.activeNavLink),
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("traffic")}
                    >
                      Traffic
                    </NavLink>
                  </NavItem>

                  {/* Security tab */}
                  {/* <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "security" && deviceComponentStyles.activeNavLink)
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("security")}
                    >
                      Security
                    </NavLink>
                  </NavItem> */}

                  {/* Diagnostics tab */}
                  {/* <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "diagnostics" &&
                          deviceComponentStyles.activeNavLink),
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("diagnostics")}
                    >
                      Diagnostics
                    </NavLink>
                  </NavItem> */}

                  {/* Application tab */}
                  {/* <NavItem>
                    <NavLink
                      style={{
                        ...deviceComponentStyles.navLink,
                        ...(arrowNavTab === "application" &&
                          deviceComponentStyles.activeNavLink),
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("application")}
                    >
                      Application
                    </NavLink>
                  </NavItem> */}

                  {deviceName.includes(["goldstone"]) ? (
                    <NavItem>
                      <NavLink
                        style={{ cursor: "pointer" }}
                        className={classnames({
                          active: arrowNavTab === "2",
                        })}
                        onClick={() => {
                          arrowNavToggle("2");
                        }}
                      >
                        Optical Monitor
                      </NavLink>
                    </NavItem>
                  ) : (
                    ""
                  )}
                </Nav>

                <TabContent activeTab={arrowNavTab} className="text-muted">
                  {/* Overview content */}
                  <TabPane tabId="overview">
                    <div style={{ marginTop: "-16px" }} className="mb-3">
                      <>
                        <Interface deviceId={deviceId} />
                      </>
                    </div>
                  </TabPane>
                  {/* System content */}
                  <TabPane tabId="system">
                    <div style={{ marginTop: "-16px" }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                systemSubTab === "overview"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setSystemSubTab("overview")}
                          >
                            Information
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                systemSubTab === "peripherals"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setSystemSubTab("peripherals")}
                          >
                            Peripherals
                          </NavLink>
                        </NavItem>
                        {/* <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "license" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("license")}
                          >
                            License
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "basic" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("basic")}
                          >
                            Basic CFG
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "slot" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("slot")}
                          >
                            Slot
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "mode" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("mode")}
                          >
                            Mode
                          </NavLink>
                        </NavItem>  
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "sfcfg" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("sfcfg")}
                          >
                            sfcfg
                          </NavLink>
                        </NavItem> 
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "nosinformation" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("nosinformation")}
                          >
                            NOS Information
                          </NavLink>
                        </NavItem>
                         <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "vppbasetime" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("vppbasetime")}
                          >
                            VPP Base Time
                          </NavLink>
                        </NavItem> 
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                systemSubTab === "syslog"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setSystemSubTab("syslog")}
                          >
                            SysLogs
                          </NavLink>
                        </NavItem>*/}
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                systemSubTab === "snmp"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setSystemSubTab("snmp")}
                          >
                            SNMP
                          </NavLink>
                        </NavItem>

                        {/*   <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                systemSubTab === "sysdebug"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setSystemSubTab("sysdebug")}
                          >
                            System Debug
                          </NavLink>
                        </NavItem>
                       <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "logs" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("logs")}
                          >
                            Logs
                          </NavLink>
                        </NavItem> 
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                systemSubTab === "sfrestmen"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setSystemSubTab("sfrestmen")}
                          >
                            SF Rest Memory
                          </NavLink>
                        </NavItem>
                         <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "settings" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("settings")}
                          >
                            Settings
                          </NavLink>
                        </NavItem> */}
                      </Nav>
                    </div>

                    {/* System sub-tab content */}
                    {systemSubTab === "overview" && <SystemInformation />}
                    {systemSubTab === "peripherals" && (
                      <Peripherals deviceId={deviceId} />
                    )}
                    {systemSubTab === "license" && <License />}
                    {systemSubTab === "slot" && <SystemSlot />}
                    {systemSubTab === "mode" && <SystemMode />}
                    {systemSubTab === "sfcfg" && <Sfcfg />}
                    {systemSubTab === "syslog" && <SyslogyLogs_logs />}
                    {systemSubTab === "snmp" && <SNMPCommunity />}
                    {systemSubTab === "sysdebug" && <SysDebug />}
                    {systemSubTab === "sfrestmen" && <Sfrestmen />}
                    {systemSubTab === "logs" && <SystemLogs />}

                    {systemSubTab === "settings" && <Upgrade />}
                    {systemSubTab === "nosinformation" && <NOSInformation />}
                    {systemSubTab === "vppbasetime" && <VppBasetime />}
                    {systemSubTab === "basic" && <License_slot_mode />}
                  </TabPane>
                  {/* Network content */}
                  <TabPane tabId="network">
                    <div style={{ marginTop: "-16px" }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "interfaceconfig"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("interfaceconfig")}
                          >
                            Interface
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "elag"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("elag")}
                          >
                            ELAG
                          </NavLink>
                        </NavItem>
                        {/* <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "tcpipstack"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("tcpipstack")}
                          >
                            TCP/IP Stack
                          </NavLink>
                        </NavItem> */}
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "ipreassembly"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("ipreassembly")}
                          >
                            IP Reassembly
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "ingressgroup"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("ingressgroup")}
                          >
                            Ingress Group
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "gtp"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("gtp")}
                          >
                            GTP
                          </NavLink>
                        </NavItem>
                        {/* <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "sip"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("sip")}
                          >
                            SIP
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                networkSubTab === "gre"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("gre")}
                          >
                            GRE
                          </NavLink>
                        </NavItem>
                         <NavItem>}
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: networkSubTab === "sf_tm" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("sf_tm")}
                          >
                            SF TM
                          </NavLink>
                        </NavItem> */}
                      </Nav>
                      {networkSubTab === "interfaceconfig" && (
                        <InterfaceIndex />
                      )}
                      {networkSubTab === "elag" && <ElagIndex />}
                      {networkSubTab === "tcpipstack" && <TCPIPIndex />}
                      {networkSubTab === "ipreassembly" && <IPReass />}
                      {networkSubTab === "ingressgroup" && (
                        <IngressGroupIndex />
                      )}
                      {networkSubTab === "gtp" && <GTPV2Index />}
                      {networkSubTab === "sip" && <SIP />}
                      {networkSubTab === "gre" && <GRE />}
                      {/* {networkSubTab === "sf_tm" && <SftmIndex />} */}
                    </div>
                  </TabPane>

                  {/* Traffic content */}
                  <TabPane tabId="traffic">
                    <div style={deviceComponentStyles.subTabContainer}>
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              ...deviceComponentStyles.subTabLink,
                              ...(trafficSubTab === "netflow" &&
                                deviceComponentStyles.activeSubTabLink),
                            }}
                            onClick={() => setTrafficSubTab("netflow")}
                          >
                            NetFlow
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                trafficSubTab === "sflow"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTrafficSubTab("sflow")}
                          >
                            SFlow
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                trafficSubTab === "flow"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTrafficSubTab("flow")}
                          >
                            Flow
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                trafficSubTab === "tcpreass"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTrafficSubTab("tcpreass")}
                          >
                            TCP Reassembly
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                trafficSubTab === "flowregex"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTrafficSubTab("flowregex")}
                          >
                            Flow Regex
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                trafficSubTab === "packetBroker"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTrafficSubTab("packetBroker")}
                          >
                            ACL
                          </NavLink>
                        </NavItem>

                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                trafficSubTab === "loadbalance"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTrafficSubTab("loadbalance")}
                          >
                            Actions
                          </NavLink>
                        </NavItem>
                        {/* <NavItem>
                          <NavLink
                             style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: trafficSubTab === "acl" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setTrafficSubTab("acl")}
                          >
                            ACL
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                             style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: trafficSubTab === "ruletoact" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setTrafficSubTab("ruletoact")}
                          >
                            Rule to Act
                          </NavLink>
                        </NavItem> */}
                      </Nav>
                      {trafficSubTab === "netflow" && <Netflow />}
                      {trafficSubTab === "sflow" && <Statistics />}
                      {trafficSubTab === "tcpreass" && <TCPReassIndex />}
                      {trafficSubTab === "flowregex" && <Flowregex />}
                      {trafficSubTab === "flow" && <Flow />}
                      {trafficSubTab === "packetBroker" && <PacketBroker />}
                      {trafficSubTab === "loadbalance" && <LoadBalance />}
                      {/* {trafficSubTab == "acl" && <A />} */}
                    </div>
                  </TabPane>

                  {/* Security content */}
                  <TabPane tabId="security">
                    <div style={deviceComponentStyles.subTabContainer}>
                      <Nav tabs>
                        {/* <NavItem>
                          <NavLink
                            style={{
                              ...deviceComponentStyles.subTabLink,
                              ...(securitySubTab === "ssltls" && deviceComponentStyles.activeSubTabLink)
                            }}
                            onClick={() => setSecuritySubTab("ssltls")}
                          >
                            SSL/TLS
                          </NavLink>
                        </NavItem> */}
                        {/* <NavItem>
                          <NavLink
                            style={{
                              ...deviceComponentStyles.subTabLink,
                              ...(securitySubTab === "tcpencap" && deviceComponentStyles.activeSubTabLink)
                            }}
                            onClick={() => setSecuritySubTab("tcpencap")}
                          >
                            TCP Encapsulation
                          </NavLink>
                        </NavItem> */}
                      </Nav>
                      {/* {securitySubTab === "ssltls" && <UserMGNT/>} */}
                      {securitySubTab === "tcpencap" && <TCP_ENCPindex />}
                    </div>
                  </TabPane>

                  {/* Troubleshoot content */}
                  <TabPane tabId="troubleshoot">
                    <div style={{ marginTop: "-16px" }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                troubleshootSubTab === "logs"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTroubleshootSubTab("logs")}
                          >
                            Logs
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                troubleshootSubTab === "alarms"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setTroubleshootSubTab("alarms")}
                          >
                            Alarms
                          </NavLink>
                        </NavItem>
                      </Nav>
                      {troubleshootSubTab === "logs" && <SyslogyLogs_logs />}
                      {troubleshootSubTab === "alarms" && (
                        <SyslogyLogs_alarms />
                      )}
                    </div>
                  </TabPane>

                  {/* Diagnostics content */}
                  <TabPane tabId="diagnostics">
                    <div style={{ marginTop: "-16px" }} className="mb-3">
                      <Nav tabs>
                        {/* <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: diagnosticsSubTab === "sfpcap" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setDiagnosticsSubTab("sfpcap")}
                          >
                            Sfpcap
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: diagnosticsSubTab === "vpp" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setDiagnosticsSubTab("vpp")}
                          >
                            VPP
                          </NavLink>
                        </NavItem> */}
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                diagnosticsSubTab === "hwdpsk"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setDiagnosticsSubTab("hwdpsk")}
                          >
                            HW-DPDK
                          </NavLink>
                        </NavItem>
                      </Nav>
                      {/* {diagnosticsSubTab === "sfpcap" && <Diagnostics />}
                        {diagnosticsSubTab === "VPP" && <SNMPCommunity />} */}
                      {diagnosticsSubTab === "hwdpsk" && <HWDPDK />}
                    </div>
                  </TabPane>

                  {/* Application content */}
                  <TabPane tabId="application">
                    <div style={{ marginTop: "-16px" }} className="mb-3">
                      <Nav tabs>
                        {/* <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: applicationSubTab === "dns" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setApplicationSubTab("dns")}
                          >
                            DNS
                          </NavLink>
                        </NavItem> */}
                        {/* <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: applicationSubTab === "docker" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setApplicationSubTab("docker")}
                          >
                            Docker
                          </NavLink>
                        </NavItem> */}
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom:
                                applicationSubTab === "http"
                                  ? "2px solid #0AB39C"
                                  : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setApplicationSubTab("http")}
                          >
                            HTTP
                          </NavLink>
                        </NavItem>
                      </Nav>
                      {/* {diagnosticsSubTab === "sfpcap" && <Diagnostics />}
                        {diagnosticsSubTab === "VPP" && <SNMPCommunity />} */}
                      {applicationSubTab === "dns" && <DNSIndex />}
                      {applicationSubTab === "http" && (
                        <HTTPIndex
                          isActive={
                            arrowNavTab === "application" &&
                            applicationSubTab === "http"
                          }
                        />
                      )}
                    </div>
                  </TabPane>

                  <TabPane tabId="ELAG" id="arrow-contact">
                    {arrowNavTab == "ELAG" ? <ElagIndex /> : ""}
                  </TabPane>

                  <TabPane tabId="snmp" id="arrow-contact">
                    {arrowNavTab == "snmp" ? <SNMPCommunity /> : ""}
                  </TabPane>

                  <TabPane tabId="flowregex" id="arrow-contact">
                    {arrowNavTab == "flowregex" ? <Flowregex /> : ""}
                  </TabPane>
                  <TabPane tabId="config" id="arrow-contact">
                    {arrowNavTab == "config" ? <Interfaces /> : ""}
                  </TabPane>
                  <TabPane tabId="interfaceconfig" id="arrow-contact">
                    {arrowNavTab == "interfaceconfig" ? <InterfaceIndex /> : ""}
                  </TabPane>
                </TabContent>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
      <Modal
        isOpen={deviceSettingModal}
        toggle={() => setDeviceSettingModal(!deviceSettingModal)}
      >
        <ModalHeader toggle={() => setDeviceSettingModal(!deviceSettingModal)}>
          <label>Device Setting</label>
        </ModalHeader>
        <ModalBody>
          <DeviceSetting
            deviceSettingModal={deviceSettingModal}
            setDeviceSettingModal={setDeviceSettingModal}
          />
        </ModalBody>
        <ModalFooter></ModalFooter>
      </Modal>
      <Modal
        isOpen={clearConfigModal}
        toggle={() => !clearingConfig && setClearConfigModal(false)}
        centered
        style={modalStyles.container}
      >
        <ModalHeader
          toggle={() => !clearingConfig && setClearConfigModal(false)}
          className="border-bottom"
          style={modalStyles.header}
        >
          <div style={modalStyles.headerContent}>
            <i
              className="ri-error-warning-line text-warning me-2 fs-4"
              style={modalStyles.warningIcon}
            />
            Clear All Configurations
          </div>
        </ModalHeader>
        <ModalBody style={modalStyles.body}>
          <p className="mb-0">
            Are you sure you want to clear all configurations? This action
            cannot be undone.
          </p>
        </ModalBody>
        <ModalFooter style={modalStyles.footer}>
          <Button
            style={modalStyles.cancelButton}
            onClick={() => setClearConfigModal(false)}
            disabled={clearingConfig}
          >
            <i className="ri-close-line me-1" />
            Cancel
          </Button>
          <Button
            style={modalStyles.clearButton}
            onClick={handleClearConfig}
            disabled={clearingConfig}
          >
            {clearingConfig ? (
              <>
                <i className="ri-loader-4-line me-1 animate-spin" />
                Clearing...
              </>
            ) : (
              <>
                <i className="ri-delete-bin-line me-1" />
                Clear All
              </>
            )}
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default DeviceComponents_pro;
