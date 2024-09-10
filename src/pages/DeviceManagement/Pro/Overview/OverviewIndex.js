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
        <div className='bg-light'>
            <div className='row'>
                <div style={{ width: '10%', minHeight: '100%' }}>
                    <Nav vertical pills>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "0" })}
                                onClick={() => { toggle("0"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                Configuration
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "1" })}
                                onClick={() => { toggle("1"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                License , Slot & Mode info
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "2" })}
                                onClick={() => { toggle("2"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                System Information
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "3" })}
                                onClick={() => { toggle("3"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                System Status
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "4" })}
                                onClick={() => { toggle("4"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                Sfrestmen
                            </NavLink>
                        </NavItem>

                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "5" })}
                                onClick={() => { toggle("5"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                Sfcfg
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "6" })}
                                onClick={() => { toggle("6"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                Vpp Basetime
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "7" })}
                                onClick={() => { toggle("7"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                Sysmode
                            </NavLink>
                        </NavItem>
                        <NavItem style={{ padding: '1px', border: '1px solid #dee2e6', borderRadius: '4px', marginBottom: '2px' }}>
                            <NavLink
                                className={classnames({ active: activeTab === "8" })}
                                onClick={() => { toggle("8"); }}
                                style={{ padding: '4px 2px' }}
                            >
                                Restart Docker
                            </NavLink>
                        </NavItem>
                    </Nav>
                </div>
                <div style={{ width: '90%' }}>
                    <div className='bg-white border rounded' style={{ minHeight: '99%', padding: '10px' }}>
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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OverviewIndex;