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
} from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import classnames from "classnames";

import DeviceOverview from "./DeviceOverview";
import Peripherals from "./Peripherals";
import DeviceInterface from "./DeviceInterface";
import DeviceXconnect from "./DeviceXconnect";
import DevicePacketBroker from "./DevicePacketBroker";
import XConnectSetup from "../Layer/XConnect/XConnectSetup";
import PacketProkerSetup from "../Routing/PacketProker";
import Interface from "../Routing/Interface";
import OpticalMonitoring from "./opticalMonitoring";
import TrafficStats from "./TrafficStats";
import { useParams } from "react-router-dom";
import DeviceSetting from "./DeviceSetting";
import OcnosL2Vpn from "./OcnosL2Vpn";
import OcnosOspf from "../DeviceManagement/OcnosDevice/ospf";
import OcnosIsis from "./OcnosDevice/isis";
import OcnosLdf from "./OcnosDevice/OcnosLdf/ocnosLdf";

const DeviceComponents = (props) => {
  const deviceId = useParams().id;
  const deviceName = useParams().osVersion;
  const history = useNavigate();
  const [arrowNavTab, setarrowNavTab] = useState("1");
  const [deviceSettingModal, setDeviceSettingModal] = useState(false);
  const [deviceList, setDeviceList] = useState([]);
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetchDevices();
  }, []);
  const arrowNavToggle = (tab) => {

    if (arrowNavTab !== tab) {
      setarrowNavTab(tab);
    }
  };

  const handleDeviceSettingModal = () => {
    setDeviceSettingModal(true);
  };

  const fetchDevices = async () => {
    try {
      const response = await fetch("http://localhost:8081/device");
      if (!response.ok) {
        throw new Error("Failed to fetch device data");
      }
      const items = await response.json();
      setDevices(items);
    } catch (error) {
      console.error("Error fetching device data:", error);
      // Handle the error state or display an error message to the user
    }
  };


  const currentDevice = devices.find((device) => device.deviceId === deviceId);
  const hidePacketBroker =
    currentDevice && currentDevice.osVersion === "goldstone";
  const hideXConnect = currentDevice && currentDevice.osVersion === "sonic";
  const hidePacketBrokerAndXConnect =
    currentDevice && currentDevice.osVersion === "ocnos";
  return (
    <>
      <Container fluid>
        <Row className="d-flex justify-content-between">
          <Col className="fs-3 d-flex align-items-center gap-2">
            <span>
              {" "}
              <b>Device ID :</b> {deviceId}
            </span>
            <span
              className="text-primary"
              onClick={() => history("/inventory")}
              id="backButton"
            >
              {" "}
              <i class="ri-arrow-left-circle-line fs-1"></i>
            </span>
            <UncontrolledTooltip placement="bottom" target="backButton">
              Back to Devices{" "}
            </UncontrolledTooltip>
          </Col>
          <Col className="d-flex justify-content-end">
            <div
              className="col-auto"
              onClick={() => handleDeviceSettingModal()}
            >
              <i
                class="ri-settings-3-line fs-3 bg-warning rounded p-2"
                id="deviceSetting"
              ></i>
              <UncontrolledTooltip placement="bottom" target="deviceSetting">
                Device Setting
              </UncontrolledTooltip>
            </div>
          </Col>
          <hr />
        </Row>
        <Row>
          <Col xxl={12}>
            {/* <h5 className="mb-3">Arrow Nav tabs</h5> */}
            <Card>
              <CardBody>
                <Nav
                  pills
                  className="nav nav-pills arrow-navtabs nav-success bg-light mb-3"
                >
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "1",
                      })}
                      onClick={() => {
                        arrowNavToggle("1");
                      }}
                    >
                      Overview
                    </NavLink>
                  </NavItem>

                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "6",
                      })}
                      onClick={() => {
                        arrowNavToggle("6");
                      }}
                    >
                      Peripherals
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
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "3",
                      })}
                      onClick={() => {
                        arrowNavToggle("3");
                      }}
                    >
                      Interface
                    </NavLink>
                  </NavItem>
                  {!hidePacketBrokerAndXConnect && (
                    <>
                      {!hideXConnect && (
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
                      )}
                      <NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "7",
                          })}
                          onClick={() => {
                            arrowNavToggle("7");
                          }}
                        >
                          Traffic Stats
                        </NavLink>
                      </NavItem>
                      {!hidePacketBroker && (
                        <NavItem>
                          <NavLink
                            style={{ cursor: "pointer" }}
                            className={classnames({
                              active: arrowNavTab === "5",
                            })}
                            onClick={() => {
                              arrowNavToggle("5");
                            }}
                          >
                            PacketBroker
                          </NavLink>
                        </NavItem>
                      )}
                    </>
                  )}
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
                  {deviceName === "ocnos" && (
                  <>
                  {/* <NavItem>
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
                    </NavItem> */}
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
                          OSPF
                        </NavLink>
                      </NavItem><NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "9",
                          })}
                          onClick={() => {
                            arrowNavToggle("9");
                          } }
                        >
                          ISIS
                        </NavLink>
                      </NavItem><NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "10",
                          })}
                          onClick={() => {
                            arrowNavToggle("10");
                          } }
                        >
                          LDF
                        </NavLink>
                      </NavItem><NavItem>
                        <NavLink
                          style={{ cursor: "pointer" }}
                          className={classnames({
                            active: arrowNavTab === "11",
                          })}
                          onClick={() => {
                            arrowNavToggle("11");
                          } }
                        >
                          L2VPN
                        </NavLink>
                      </NavItem></>
                  )}
                </Nav>


                <TabContent activeTab={arrowNavTab} className="text-muted">
                  <TabPane tabId="1" id="arrow-overview">
                    {arrowNavTab == 1 ? <DeviceOverview /> : ""}
                  </TabPane>
                  <TabPane tabId="6" id="arrow-overview">
                    {arrowNavTab == 6 ? (
                      <Peripherals deviceId={deviceId} />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="2" id="arrow-overview">
                    {arrowNavTab == 2 ? <OpticalMonitoring /> : ""}
                  </TabPane>
                  <TabPane tabId="3" id="arrow-profile">
                    {/* <DeviceInterface /> */}
                    {arrowNavTab == 3 ? <Interface deviceId={deviceId} /> : ""}
                  </TabPane>
                  <TabPane tabId="4" id="arrow-contact">
                    {/* <DeviceXconnect /> */}
                    {hideXConnect ? null : arrowNavTab == 4 ? (
                      <XConnectSetup deviceId={deviceId} />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="5" id="arrow-contact">
                    {/* <DevicePacketBroker /> */}
                    {hidePacketBroker ? null : arrowNavTab == 5 ? (
                      <PacketProkerSetup deviceId={deviceId} />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="7" id="arrow-contact">
                    {/* <DevicePacketBroker /> */}
                    {arrowNavTab == 7 ? (
                      <TrafficStats deviceId={deviceId} />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="11" id="arrow-contact">
                    {arrowNavTab == 11 ? (
                      <OcnosL2Vpn />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="8" id="arrow-contact">
                    {arrowNavTab == 8 ? (
                      <OcnosOspf />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="9" id="arrow-contact">
                    {arrowNavTab == 9 ? (
                      <OcnosIsis />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  <TabPane tabId="10" id="arrow-contact">
                    {arrowNavTab == 10 ? (
                      <OcnosLdf />
                    ) : (
                      ""
                    )}
                  </TabPane>
                  {/* <TabPane tabId="8" id="arrow-contact">
                    {arrowNavTab == 8 ? <DeviceSetting /> : ""}
                  </TabPane> */}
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
