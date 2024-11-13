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
} from "reactstrap";
import { ToastContainer } from "react-toastify";
import classnames from "classnames";
import Peripherals from "./Pro/Peripherals/Peripherals";
import OpticalMonitoring from "./Pro/opticalMonitoring";
import { useParams } from "react-router-dom";
import DeviceSetting from "./DeviceSetting";
import GRE from './Pro/Interfaces/GRE/GRE';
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
import Flowregex from "../DeviceManagement/Pro/Flowregex"
import Flow from "./Pro/Interfaces/Flow/flow";
import IngressGroupIndex from "./Pro/Interfaces/IngressGroup/IngressGroupIndex";

import { useNavigate } from "react-router-dom";
import SystemInformation from "./Pro/Overview/SystemInformation";
import License_slot_mode from "./Pro/Overview/license_slot_mode";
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
import { DOMAIN, PORT_8081, PROTOCOL } from "../../helpers/url_helper";
import axios from "axios";
const DeviceComponents_pro = (props) => {
  const dispatch = useDispatch();
  const deviceId = useParams().id;
  const deviceName = useParams().osVersion;
  const history = useNavigate();
  const [arrowNavTab, setarrowNavTab] = useState("overview");
  const [deviceSettingModal, setDeviceSettingModal] = useState(false);
  const [devices, setDevices] = useState([]);
  const [systemSubTab, setSystemSubTab] = useState("overview");
  const [networkSubTab, setNetworkSubTab] = useState("interface");
  const [trafficSubTab, setTrafficSubTab] = useState("netflow");
  const [securitySubTab, setSecuritySubTab] = useState("ssltls");
  const [diagnosticsSubTab, setDiagnosticsSubTab] = useState("sfpcap");
  const [applicationSubTab, setApplicationSubTab] = useState("dns");
  const [managementSubTab, setManagementSubTab] = useState("users");
  const [troubleshootSubTab, setTroubleshootSubTab] = useState("logs");
  const [deviceStatus, setDeviceStatus] = useState("unreachable");

  useEffect(() => {
    // fetchDevices();
  }, []);

  useEffect(() => {
    const fetchDeviceStatus = async () => {
      try { 
        const requestBody = {
          pageNo: 1,
          pageSize: 10,
          sortBy: "deviceId",
          sortOrder: "ASC",
          deviceId: deviceId
        };

        const response = await axios.post(
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
          requestBody
        );

        // Find the device in the response
        const device = response?.deviceListResponseDTO?.find(
          device => device.deviceId === deviceId
        );
        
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

  console.log("deviceStatus:", deviceStatus);
  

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

  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }));
  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUsername = sessionstoragedata.username;

  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );


  const currentDevice = devices.find((device) => device.deviceId === deviceId);
  const hidePacketBroker =
    currentDevice && currentDevice.osVersion === "goldstone";
  return (
    <>
    <ToastContainer autoClose={3000} pauseOnFocusLoss={false} pauseOnHover={true} position="top-right" />
      <Container fluid style={{marginTop:'55px'}}>
        <div
          className="position-relative"
          style={{
            marginBottom: "-1px",
            zIndex: 1
          }}
        >
          <div
            className="position-relative"
            style={{
              marginBottom: "-1px",
              zIndex: 1,
              display: "inline-block",
              padding: "0.5em 1em",
              border: "1px solid #e9ebec",
              borderBottom: "none",
              borderRadius: "0.8em 1rem 0 0",
              // Curved effect using mask
              borderRight: "0.8em solid transparent",
              WebkitMask: `
            radial-gradient(0.8em at 0.8em 0, transparent 98%, black 101%)
            calc(-0.8em) 100%/100% 0.8em repeat-x,
            linear-gradient(black, black) padding-box
        `,
              mask: `
            radial-gradient(0.8em at 0.8em 0, transparent 98%, black 101%)
            calc(-0.8em) 100%/100% 0.8em repeat-x,
            linear-gradient(black, black) padding-box
        `,
              // Remove left curve for left tab
              borderLeft: "none",
              marginLeft: '-11.4px',


              backgroundColor: "#fff"
            }}
          >
            <div
              className="d-inline-flex align-items-center"
            >
              <span
                id="statusDot"
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: deviceStatus === "reachable" ? "#0ab39c" : "#f06548",
                  display: "inline-block",
                  marginRight: "10px"
                }}
              />
              <span className="fw-medium">{deviceId}</span>
            </div>
          </div>
        </div>
        <Row>

          <Col xxl={12} style={{ padding: "0px", paddingRight: '0px' }}>

            {/* <h5 className="mb-3">Arrow Nav tabs</h5> */}
            <Card>
              <CardBody>
                <Nav className="nav nav-pills arrow-navtabs nav-success bg-light mb-3"
                >
                  {/* Overview tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "overview" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("overview")}
                    >
                      Overview
                    </NavLink>
                  </NavItem>

                  {/* System tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "system" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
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
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "network" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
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
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "traffic" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("traffic")}
                    >
                      Traffic
                    </NavLink>
                  </NavItem>

                  {/* Security tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "security" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("security")}
                    >
                      Security
                    </NavLink>
                  </NavItem>

                  {/* Diagnostics tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "diagnostics" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("diagnostics")}
                    >
                      Diagnostics
                    </NavLink>
                  </NavItem>

                  {/* Application tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "application" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("application")}
                    >
                      Application
                    </NavLink>
                  </NavItem>

                  {/* Monitoring tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "monitoring" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("monitoring")}
                    >
                      Monitoring
                    </NavLink>
                  </NavItem>
                  {/* Management tab */}
                  <NavItem>
                    <NavLink
                      style={{
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "management" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("management")}
                    >
                      Management
                    </NavLink>
                  </NavItem>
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



                  {/* <NavItem>
                    <NavLink
                       style={{ 
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "snmp" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("snmp")}
                    >
                      SNMP
                    </NavLink>
                  </NavItem>

               
                 <NavItem>
                    <NavLink
                       style={{ 
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "troubleshoot" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("troubleshoot")}
                    >
                      Troubleshoot
                    </NavLink>
                  </NavItem>


        
                 <NavItem>
                    <NavLink
                       style={{ 
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "flowregex" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C",
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("flowregex")}
                    >
                      Flow Regex
                    </NavLink>
                  </NavItem>
               
                    <NavItem>
                    <NavLink
                       style={{ 
                        cursor: "pointer",
                        color: "#333",
                        ...(arrowNavTab === "config" && {
                          backgroundColor: "transparent",
                          borderBottom: "2px solid #0AB39C", 
                          borderRadius: 0
                        })
                      }}
                      className="nav-link"
                      onClick={() => arrowNavToggle("config")}
                    >
                      Config
                    </NavLink>
                  </NavItem> */}
                </Nav>

                <TabContent activeTab={arrowNavTab} className="text-muted">
                  {/* Overview content */}
                  <TabPane tabId="overview">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                    <Interface deviceId={deviceId} />
                    </div>
                    </TabPane>
                  {/* System content */}
                  <TabPane tabId="system">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "overview" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: systemSubTab === "peripherals" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("peripherals")}
                          >
                            Peripherals
                          </NavLink>
                        </NavItem>
                        <NavItem>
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
                              borderBottom: systemSubTab === "syslog" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("syslog")}
                          >
                            System Logs
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "snmp" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("snmp")}
                          >
                            SNMP
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "sysdebug" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                      </Nav>
                    </div>

                    {/* System sub-tab content */}
                    {systemSubTab === "overview" && <SystemInformation />}
                    {systemSubTab === "peripherals" && <Peripherals deviceId={deviceId} />}
                    {systemSubTab === "license" && <License_slot_mode />}
                    {systemSubTab === "syslog" && <SyslogyLogs_logs />}
                    {systemSubTab === "snmp" && <SNMPCommunity />}
                    {systemSubTab === "sysdebug" && <SysDebug />}
                  </TabPane>
                  {/* Network content */}
                  <TabPane tabId="network">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: networkSubTab === "interface" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setNetworkSubTab("interface")}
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
                              borderBottom: networkSubTab === "elag" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setNetworkSubTab("elag")}
                          >
                            ELAG
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: networkSubTab === "tcpipstack" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setNetworkSubTab("tcpipstack")}
                          >
                            TCP/IP Stack
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: networkSubTab === "ipreassembly" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: networkSubTab === "ingressgroup" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: networkSubTab === "gtp" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setNetworkSubTab("gtp")}
                          >
                            GTP
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: networkSubTab === "sip" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: networkSubTab === "gre" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out",
                            }}
                            onClick={() => setNetworkSubTab("gre")}
                          >
                            GRE
                          </NavLink>
                        </NavItem>
                      </Nav>
                      {networkSubTab === "interface" && <Interface deviceId={deviceId} />}
                      {networkSubTab === "elag" && <ElagIndex />}
                      {networkSubTab === "tcpipstack" && <TCPIPIndex />}
                      {networkSubTab === "ipreassembly" && <IPReass />}
                      {networkSubTab === "ingressgroup" && <IngressGroupIndex />}
                      {networkSubTab === "gtp" && <GTPV2Index />}
                      {networkSubTab === "sip" && <SIP />}
                      {networkSubTab === "gre" && <GRE/>}
                    </div>
                  </TabPane>

                  {/* Traffic content */}
                  <TabPane tabId="traffic">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: trafficSubTab === "netflow" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: trafficSubTab === "sflow" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: trafficSubTab === "flow" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: trafficSubTab === "tcpreass" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: trafficSubTab === "flowregex" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: trafficSubTab === "sfreshment" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setTrafficSubTab("sfreshment")}
                          >
                            Sfreshment
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: trafficSubTab === "packetBroker" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setTrafficSubTab("packetBroker")}
                          >
                            Packet Broker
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
                      {trafficSubTab === "sfreshment" && <Sfrestmen />}
                      {trafficSubTab === "flow" && <Flow />}
                      {trafficSubTab === "packetBroker" && <PacketBroker />}
                      {/* {trafficSubTab == "acl" && <A />} */}
                    </div>
                  </TabPane>

                  {/* Security content */}
                  <TabPane tabId="security">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: securitySubTab === "ssltls" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSecuritySubTab("ssltls")}
                          >
                            SSL/TLS
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: securitySubTab === "tcpencap" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSecuritySubTab("tcpencap")}
                          >
                            TCP Encapsulation
                          </NavLink>
                        </NavItem>

                      </Nav>
                      {/* {securitySubTab === "ssltls" && <UserMGNT/>} */}
                      {securitySubTab === "tcpencap" && <TCP_ENCPindex />}

                    </div>
                  </TabPane>

                  {/* Management content */}
                  <TabPane tabId="management">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: managementSubTab === "users" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setManagementSubTab("users")}
                          >
                            Users
                          </NavLink>
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: managementSubTab === "settings" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setManagementSubTab("settings")}
                          >
                            Settings
                          </NavLink>
                        </NavItem>

                      </Nav>
                      {managementSubTab === "users" && <UserMGNT />}
                      {managementSubTab === "settings" && <Upgrade />}

                    </div>
                  </TabPane>

                  {/* Troubleshoot content */}
                  <TabPane tabId="troubleshoot">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: troubleshootSubTab === "logs" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                              borderBottom: troubleshootSubTab === "alarms" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setTroubleshootSubTab("alarms")}
                          >
                            Alarms
                          </NavLink>
                        </NavItem>

                      </Nav>
                      {troubleshootSubTab === "logs" && <SyslogyLogs_logs />}
                      {troubleshootSubTab === "alarms" && <SyslogyLogs_alarms />}

                    </div>
                  </TabPane>

                  {/* Diagnostics content */}
                  <TabPane tabId="diagnostics">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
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
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: diagnosticsSubTab === "hwdpsk" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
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
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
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
                        </NavItem>
                        <NavItem>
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
                        </NavItem>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: applicationSubTab === "http" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setApplicationSubTab("http")}
                          >
                            HTTP
                          </NavLink>
                        </NavItem>
                      </Nav>
                      {/* {diagnosticsSubTab === "sfpcap" && <Diagnostics />}
                        {diagnosticsSubTab === "VPP" && <SNMPCommunity />} */}
                      {applicationSubTab === "http" && <HTTPIndex isActive={arrowNavTab === "application" && applicationSubTab === "http"} />}                    </div>
                  </TabPane>

                  <TabPane tabId="2" id="arrow-overview">
                    {arrowNavTab == 2 ? <OpticalMonitoring /> : ""}
                  </TabPane>

                  <TabPane tabId="4" id="arrow-contact">
                  </TabPane>
                  <TabPane tabId="5" id="arrow-contact">
                    {/* <DevicePacketBroker /> */}
                    {hidePacketBroker ? null : arrowNavTab == 5 ? (
                      // <PacketProkerSetup deviceId={deviceId} />
                      <PocketBrockerMaplist />
                    ) : (
                      ""
                    )}
                  </TabPane>

                  <TabPane tabId="ELAG" id="arrow-contact">
                    {arrowNavTab == "ELAG" ? <ElagIndex /> : ""}
                  </TabPane>
                  <TabPane tabId="8" id="arrow-contact">
                    {/* {arrowNavTab == 8 ? <OcnosOspf /> : ""} */}
                  </TabPane>
                  <TabPane tabId="9" id="arrow-contact">
                    {/* {arrowNavTab == 9 ? <OcnosIsis /> : ""} */}
                  </TabPane>
                  <TabPane tabId="10" id="arrow-contact">
                    {/* {arrowNavTab == 10 ? <OcnosLdf /> : ""} */}
                  </TabPane>
                  <TabPane tabId="12" id="arrow-overview">
                    {arrowNavTab == 12 ? <SyslogyLogs_logs /> : ""}
                  </TabPane>
                  <TabPane tabId="13" id="arrow-overview">
                    {arrowNavTab == 13 ? <SyslogyLogs_alarms /> : ""}
                  </TabPane>
                  <TabPane tabId="14" id="arrow-contact">
                    {arrowNavTab == 14 ? <AlarmsCongifTab /> : ""}
                  </TabPane>
                  <TabPane tabId="snmp" id="arrow-contact">
                    {arrowNavTab == 'snmp' ? <SNMPCommunity /> : ""}
                  </TabPane>
                  <TabPane tabId="16" id="arrow-contact">
                    {arrowNavTab == 16 ? <SNMPTrap /> : ""}
                  </TabPane>
                  <TabPane tabId="17" id="arrow-contact">
                    {arrowNavTab == 17 ? <UserMGNT /> : ""}
                  </TabPane>
                  <TabPane tabId="18" id="arrow-contact">
                    {arrowNavTab == 18 ? <Upgrade /> : ""}
                  </TabPane>
                  <TabPane tabId="20" id="arrow-contact">
                    {arrowNavTab == 20 ? <RouteEMS /> : ""}
                  </TabPane>
                  <TabPane tabId="21" id="arrow-contact">
                    {arrowNavTab == 21 ? <MgmtIP /> : ""}
                  </TabPane>
                  <TabPane tabId="22" id="arrow-contact">
                    {arrowNavTab == 22 ? <SoftwareLicense /> : ""}
                  </TabPane>
                  <TabPane tabId="51" id="arrow-contact">
                    {arrowNavTab == 51 ? <Statistics /> : ""}
                  </TabPane>
                  <TabPane tabId="52" id="arrow-contact">
                    {arrowNavTab == 52 ? <Netflow /> : ""}
                  </TabPane>
                  <TabPane tabId="flowregex" id="arrow-contact">
                    {arrowNavTab == 'flowregex' ? <Flowregex /> : ""}
                  </TabPane>
                  <TabPane tabId="config" id="arrow-contact">
                    {arrowNavTab == 'config' ? <Interfaces /> : ""}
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
    </>
  );
};

export default DeviceComponents_pro;
