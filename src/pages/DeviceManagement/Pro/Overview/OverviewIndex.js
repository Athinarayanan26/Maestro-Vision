import React, { useState } from 'react';
import { Col, Container, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";
import classnames from "classnames";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import License_slot_mode from './license_slot_mode';
import SystemInformation from './SystemInformation';
import Systemstatus from './SystemStatus';
import Sfrestmen from './Sfrestmen';
import Sfcfg from './sfcfg';
import Systemconfiguration from './Systemconfiguration';
import VppBasetime from './Vppbasetime';
import Sysmode from './Sysmode';
import RestartDocker from './Restartdocker';

const OverviewIndex = (props) => {
    document.title =
        "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
            ? "PM-NMS"
            : "PM-NMS" + " | Overview";
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;

    const [activeTab, setActiveTab] = useState("1");

    const toggle = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };

    return (
        <>
            <Row style={{ padding: 0 }}>
                <Col style={{ maxWidth: '130px', padding: 0 }}>
                    <Nav vertical pills>
                        <NavItem style={{padding:'5px'}}>
                            <NavLink
                                className={classnames({ active: activeTab === "0" })}
                                onClick={() => { toggle("0"); }}
                            >
                                Configuration
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "1" })}
                                onClick={() => { toggle("1"); }}
                            >
                                License , Slot & Mode info
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "2" })}
                                onClick={() => { toggle("2"); }}
                            >
                                System Information
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "3" })}
                                onClick={() => { toggle("3"); }}
                            >
                                System Status
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "4" })}
                                onClick={() => { toggle("4"); }}
                            >
                                Sfrestmen
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "5" })}
                                onClick={() => { toggle("5"); }}
                            >
                                Sfcfg
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "6" })}
                                onClick={() => { toggle("6"); }}
                            >
                                Vpp Basetime
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "7" })}
                                onClick={() => { toggle("7"); }}
                            >
                                Sysmode
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink
                                className={classnames({ active: activeTab === "8" })}
                                onClick={() => { toggle("8"); }}
                            >
                                Restart Docker
                            </NavLink>
                        </NavItem>
                    </Nav>
                </Col>
                <Col style={{ maxHeight: "100vh", overflowY: "auto", width: "100%", flex: 1, paddingLeft: "3px" }}>
                    <TabContent activeTab={activeTab} className=' border-2 p-0'>
                        <TabPane tabId="1">
                            <License_slot_mode />
                        </TabPane>
                        <TabPane tabId="2">
                            <SystemInformation />
                        </TabPane>
                        <TabPane tabId="3">
                            <Systemstatus />
                        </TabPane>
                        <TabPane tabId="4">
                            <Sfrestmen />
                        </TabPane>
                        <TabPane tabId="5">
                            <Sfcfg />
                        </TabPane>
                        <TabPane tabId="6">
                            <VppBasetime />
                        </TabPane>
                        <TabPane tabId="7">
                            <Sysmode />
                        </TabPane>
                        <TabPane tabId="0">
                            <RestartDocker />
                        </TabPane>
                        <TabPane tabId="0">
                            <Systemconfiguration />
                        </TabPane>
                    </TabContent>
                </Col>
            </Row>
        </>
    );
};

export default OverviewIndex;