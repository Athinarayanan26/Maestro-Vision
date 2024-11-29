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
  UncontrolledTooltip,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import classnames from "classnames";
import DeviceOverview from "./DeviceOverview";
import Peripherals from "./Peripherals";
import Interface from "../Routing/Interface";
import OpticalMonitoring from "./opticalMonitoring";
import TrafficStats from "./TrafficStats";
import { useParams } from "react-router-dom";
import DeviceSetting from "./DeviceSetting";
 
import { isEmpty } from "lodash";
import { useSelector, useDispatch } from "react-redux";
import { getUserData } from "../../store/user/action";
import SyslogyLogs_logs from "./syslog_logs";
import SyslogyLogs_alarms from "./syslogs_alarms";
import AlarmsCongifTab from "./Alarmsconfig/Alarm_Form_Table";

import PocketBrockerMaplist from "../Routing/PacketProker/packetBrocker";
import { PORT_8081, PROTOCOL, DOMAIN } from "../../helpers/url_helper";
import SNMPCommunity from "./snmpcommunity";
import DeviceUserManagement from "./DeviceUSRMGMT";
import UserMGNT from "./UserMGNT";
import SNMPTrap from "./snmptrap";
import Upgrade from "./Upgrade";
import RouteEMS from "./RouteEMS";
import MgmtIP from "./MgmtIP";
import SoftwareLicense from "./SoftwareLicense";
import axios from "axios";
import TrafficChart from "./TrafficChart";
import InterfaceIndex from "./InterfaceIndex";




const DeviceComponents = (props) => {
  const dispatch = useDispatch();
  const deviceId = useParams().id;
  const deviceName = useParams().osVersion;
  const history = useNavigate();
  const [arrowNavTab, setarrowNavTab] = useState("overview");
  const [deviceSettingModal, setDeviceSettingModal] = useState(false);
  const [deviceList, setDeviceList] = useState([]);
  const [devices, setDevices] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [deviceStatus, setDeviceStatus] = useState("unreachable");
  const [systemSubTab, setSystemSubTab] = useState("information");
  const [troubleshootingSubTab, setTroubleshootSubTab] = useState("logs");


  const [hostname, setHostname] = useState("");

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
          `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/list`,
          requestBody
        );

        // Find the device in the response
        const device = response?.deviceListResponseDTO?.find(
          device => device.deviceId === deviceId
        );
        

        setHostname(device?.hostname);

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

  const getStatusColor = () => {
    return deviceStatus === "reachable" ? "#0ab39c" : "#f06548";
  };

  useEffect(() => {
    // fetchDevices();
  }, []);

  useEffect(() => {
    let title = "MV-NMS";

    // Set title based on active tab
    switch (arrowNavTab) {
      case "overview":
        title += " | Overview";
        break;

      case "system":
   
        if (systemSubTab) {
          switch (systemSubTab) {
            case "information": title += " | Information"; break;
            case "peripherals": title += " | Peripherals"; break;
            case "snmp": title += " | SNMP"; break;
            case "users": title += " | Users"; break;
            case "settings": title += " | Settings"; break;
          }
        }
        break;

      case "interface":
        title += " | Interface";
        break;

      case "packetbroker":
        title += " | Packet Broker";
        break;

      case "troubleshoot":
     
        if (troubleshootingSubTab) {
          switch (troubleshootingSubTab) {
            case "logs": title += " | Logs"; break;
            case "alarms": title += " | Alarms"; break;
          }
        }
        break;

      case "2": // Optical Monitor tab
        title += " | Optical Monitor";
        break;

      default:
        title += " | Device Management";
    }

    document.title = title;
  }, [arrowNavTab, systemSubTab, troubleshootingSubTab]);

  const arrowNavToggle = (tab) => {
    if (arrowNavTab !== tab) {
      setarrowNavTab(tab);
    }
  };

  useEffect(() => {
    dispatch(getUserData());
  }, [dispatch]);
  const handleDeviceSettingModal = () => {
    setDeviceSettingModal(true);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };



  const { user, success, error } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }));

  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }
      setUserId(obj.id);
      setUserName(obj.username);
      setRole(obj.roles);
    }
  }, [user]);

  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }));
  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUserId = sessionstoragedata.id;
  const sessionUsername = sessionstoragedata.username;

  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );

  const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

  const currentDevice = devices.find((device) => device.deviceId === deviceId);
  const hidePacketBroker =
    currentDevice && currentDevice.osVersion === "goldstone";
  const hideXConnect = currentDevice && currentDevice.osVersion === "sonic";
  const hidePacketBrokerAndXConnect =
    currentDevice && currentDevice.osVersion === "ocnos";
  return (
    <>
      <Container fluid style={{marginTop:'55px'}}>
      <div
          className="position-relative"
          style={{
            marginLeft:'12px',
            marginBottom: "-16px",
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
              <span className="fw-medium">
                {deviceId}
                {(hostname !== undefined && hostname !== null && hostname !== "") && 
                  <span > 
                    &nbsp;<span style={{ color: '#6c757d',fontWeight:200 }}> | </span>&nbsp;
                    {hostname}</span>
                }
              </span> 
           </div>
          </div>
        </div>
        <Row>
          <Col xxl={12} className="mt-3">
            {/* <h5 className="mb-3">Arrow Nav tabs</h5> */}
            <Card>
              <CardBody>
                <Nav
                  pills
                  className="nav nav-pills arrow-navtabs nav-success bg-light mb-3"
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

                    {/* Sysytem tab */}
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
                  {/* <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "14",
                      })}
                      onClick={() => {
                        arrowNavToggle("14");
                      }}
                    >
                      Error 500
                    </NavLink>
                  </NavItem> */}
                      {/* System tab */}
                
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
                  {/*Interface tab */}
                  <NavItem>
                    <NavLink
                     style={{
                      cursor: "pointer",
                      color: "#333",
                      ...(arrowNavTab === "interface" && {
                        backgroundColor: "transparent",
                        borderBottom: "2px solid #0AB39C",
                        borderRadius: 0
                      })
                    }}
                    className="nav-link"
                      onClick={() => {
                        arrowNavToggle("interface");
                      }}
                    >
                      Interface
                    </NavLink>
                  </NavItem>
                  {!hidePacketBrokerAndXConnect && (
                    <>
                      {/* {!hideXConnect && (
                        <NavItem>
                          <NavLink
                            style={{ cursor: "pointer" }}
                            className={classnames({
                              active: arrowNavTab === "4",
                            })}
                            onClick={() => {
                              arrowNavToggle("4");
                            }}
                          >
                            XConnect
                          </NavLink>
                        </NavItem>
                      )} */}

                 
                      {!hidePacketBroker && (
                        
                        <NavItem>
                          <NavLink
                             style={{
                              cursor: "pointer",
                              color: "#333",
                              ...(arrowNavTab === "packetbroker" && {
                                backgroundColor: "transparent",
                                borderBottom: "2px solid #0AB39C",
                                borderRadius: 0
                              })
                            }}
                            className="nav-link"
                            onClick={() => {
                              arrowNavToggle("packetbroker");
                            }}
                          >
                            PacketBroker
                          </NavLink>
                        </NavItem>
                      )}
                    </>
                  )}
                  {/* <NavItem>
                    <select
                      className="btn  custom-toggle"
                      style={{
                        backgroundColor: "#f3f6f9",
                        color: "#333",
                        outline: "none",
                        border: "none",
                      }}
                    >
                      <option onClick={() => {
                        arrowNavToggle("14");
                      }}>Alarm Configuration</option>
                      <option onClick={() => arrowNavToggle("13")}>Alarms</option>
                      <option onClick={() => arrowNavToggle("12")}>Logs</option>

                    </select>
                  </NavItem> */}

                  {/* <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "8",
                      })}
                      onClick={() => {
                        arrowNavToggle("8");
                      }}
                    >
                      Settings
                    </NavLink>
                  </NavItem> */}
                  {/* {deviceName === "ocnos" && (
                    <>
                      <NavItem>
                      <NavLink
                        style={{ cursor: "pointer" }}
                        className={classnames({
                          active: arrowNavTab === "8",
                        })}
                        onClick={() => {
                          arrowNavToggle("8");
                        } }
                      >
                        IF
                      </NavLink>
                    </NavItem> 
                      <NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "8",
                          })}
                          onClick={() => {
                            arrowNavToggle("8");
                          }}
                        >
                          OSPF
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "9",
                          })}
                          onClick={() => {
                            arrowNavToggle("9");
                          }}
                        >
                          ISIS
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "10",
                          })}
                          onClick={() => {
                            arrowNavToggle("10");
                          }}
                        >
                          LDP
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "11",
                          })}
                          onClick={() => {
                            arrowNavToggle("11");
                          }}
                        >
                          L2VPN
                        </NavLink>
                      </NavItem>
                    </>
                  )} */}
                  {/* <NavItem>
                    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                      <DropdownToggle >
                        Troubleshoot <IoIosArrowDropdown />
                      </DropdownToggle>
                      <DropdownMenu>
                        <DropdownItem>
                          <NavLink
                            style={{ cursor: "pointer" }}
                            className={classnames({
                              active: arrowNavTab === "12",
                            })}
                            onClick={() => {
                              arrowNavToggle("12");
                            }}
                          >
                            Logs
                          </NavLink>
                        </DropdownItem>
                        <DropdownItem>
                          <NavLink
                            style={{ cursor: "pointer" }}
                            className={classnames({
                              active: arrowNavTab === "13",
                            })}
                            onClick={() => {
                              arrowNavToggle("13");
                            }}
                          >
                            Alarms
                          </NavLink>
                        </DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </NavItem> */}
          
                  {/* <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "16",
                      })}
                      onClick={() => {
                        arrowNavToggle("16");
                      }}
                    >
                      SNMP Trap
                    </NavLink>
                  </NavItem> */}
       
                  
                  {/* <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "20",
                      })}
                      onClick={() => {
                        arrowNavToggle("20");
                      }}
                    >
                      Route
                    </NavLink>
                  </NavItem> */}
                  
                  {/* <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "21",
                      })}
                      onClick={() => {
                        arrowNavToggle("21");
                      }}
                    >
                      Add IP
                    </NavLink>
                  </NavItem> */}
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
                  {/* <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "22",
                      })}
                      onClick={() => {
                        arrowNavToggle("22");
                      }}
                    >
                    License
                    </NavLink> 
                    </NavItem>*/}
                    
           
                </Nav>

                <TabContent activeTab={arrowNavTab} className="text-muted">
                  <TabPane tabId="overview" id="arrow-overview">
                    {arrowNavTab === 'overview' && (
                      <>
      
                        <Interface deviceId={deviceId} />
                    


                      </>
                    )}
                  </TabPane>
                  <TabPane tabId="system" id="arrow-system">

                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: systemSubTab === "information" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("information")}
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
                              borderBottom: systemSubTab === "users" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("users")}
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
                              borderBottom: systemSubTab === "settings" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setSystemSubTab("settings")}
                          >
                            Settings
                          </NavLink>
                        </NavItem>

                      </Nav>
                   
                      {systemSubTab === "information" && <DeviceOverview />}
                      {systemSubTab === "snmp" && <SNMPCommunity />}
                      {systemSubTab === "users" && <UserMGNT />}
                      {systemSubTab === "settings" && <Upgrade />}
                      {systemSubTab === "peripherals" && <Peripherals deviceId={deviceId} />}

                    </div>
                  </TabPane>
                  <TabPane tabId="peripherals" id="arrow-overview">
                    {arrowNavTab == 'peripherals' ? (
                      <Peripherals deviceId={deviceId} />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="2" id="arrow-overview">
                    {arrowNavTab == 2 ? <OpticalMonitoring /> : ""}
                  </TabPane>
                  <TabPane tabId="interface" id="arrow-profile">
                    {/* <DeviceInterface /> */}
                    {arrowNavTab == "interface" ? <InterfaceIndex /> : ""}
                  </TabPane>
                  <TabPane tabId="4" id="arrow-contact">
                    {/* <DeviceXconnect /> */}
                    {/* {hideXConnect ? null : arrowNavTab == 4 ? (
                      <XConnectSetup deviceId={deviceId} />
                    ) : (
                      ""
                    )} */}
                  </TabPane>
                  <TabPane tabId="packetbroker" id="arrow-contact">
                    {/* <DevicePacketBroker /> */}
                    {hidePacketBroker ? null : arrowNavTab == "packetbroker" ? (
                      // <PacketProkerSetup deviceId={deviceId} />
                      <PocketBrockerMaplist />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="trafficstats" id="arrow-contact">
                    {/* <DevicePacketBroker /> */}
                    {arrowNavTab == "trafficstats" ? (
                      <TrafficStats deviceId={deviceId} />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="troubleshoot">
                    <div style={{ marginTop: '-16px' }} className="mb-3">
                      <Nav tabs>
                        <NavItem>
                          <NavLink
                            style={{
                              cursor: "pointer",
                              color: "#333",
                              backgroundColor: "transparent",
                              borderBottom: troubleshootingSubTab === "logs" ? "2px solid #0AB39C" : "none",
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
                              borderBottom: troubleshootingSubTab === "alarms" ? "2px solid #0AB39C" : "none",
                              borderRadius: 0,
                              transition: "border-bottom 0.2s ease-in-out"
                            }}
                            onClick={() => setTroubleshootSubTab("alarms")}
                          >
                            Alarms
                          </NavLink>
                        </NavItem>

                      </Nav>
                      {/* {securitySubTab === "ssltls" && <UserMGNT/>} */}
                      {troubleshootingSubTab === "logs" && <SyslogyLogs_logs />}
                      {troubleshootingSubTab === "alarms" && <SyslogyLogs_alarms />}

                    </div>
                  </TabPane>
                  <TabPane tabId="11" id="arrow-contact">
                    {/* {arrowNavTab == 11 ? <OcnosL2Vpn /> : ""} */}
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
                    {arrowNavTab == "snmp" ? <SNMPCommunity /> : ""}
                  </TabPane>
                  <TabPane tabId="16" id="arrow-contact">
                    {arrowNavTab == 16 ? <SNMPTrap /> : ""}
                  </TabPane>
                  <TabPane tabId="users" id="arrow-contact">
                    {arrowNavTab == "users" ? <UserMGNT /> : ""}
                  </TabPane>
                  <TabPane tabId="settings" id="arrow-contact">
                    {arrowNavTab == "settings" ? <Upgrade /> : ""}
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

export default DeviceComponents;

