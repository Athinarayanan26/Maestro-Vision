import React, { useState } from 'react';
import { Col, Container, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";
import classnames from "classnames";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import SystemInformation from './SystemInformation';
import Systemlicense from './Systemlicense';
import Systemstatus from './SystemStatus';
import Sfrestmen from './Sfrestmen';
import SystemSlot from './SystemSlot';
import SystemMode from './Systemmode';
import Sfcfg from './sfcfg';
const OverviewIndex = (props) => {
    document.title =
        "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
            ? "PM-NMS"
            : "PM-NMS" + " | Overview";
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    // Border Top Nav
    const [topBorderTab, settopBorderTab] = useState("1");
    const topBordertoggle = (tab) => {
        if (topBorderTab !== tab) {
            settopBorderTab(tab);
        }
    };

    // Border Top Nav Justified Tabs
    const [topBorderjustifyTab, settopBorderjustifyTab] = useState("1");
    const topBorderJustifytoggle = (tab) => {
        if (topBorderjustifyTab !== tab) {
            settopBorderjustifyTab(tab);
        }
    };
    return (
        <>
            <Container fluid className='p-0' style={{ marginLeft: "-10px" }}>
                <Row>``
                    <Col xxl={12}>
                        <Nav tabs className="nav nav-tabs nav-border-top nav-border-top-success mb-3">
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "1", })} onClick={() => { topBorderJustifytoggle("1"); }} >
                                    System License
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "2", })} onClick={() => { topBorderJustifytoggle("2"); }} >
                                    System Information
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "3", })} onClick={() => { topBorderJustifytoggle("3"); }} >
                                    System Status
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "4", })} onClick={() => { topBorderJustifytoggle("4"); }} >
                                    Sfrestmen
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "5", })} onClick={() => { topBorderJustifytoggle("5"); }} >
                                    Slot Information
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "6", })} onClick={() => { topBorderJustifytoggle("6"); }} >
                                    Mode Information
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: topBorderjustifyTab === "7", })} onClick={() => { topBorderJustifytoggle("7"); }} >
                                    Sfcfg
                                </NavLink>
                            </NavItem>
                        </Nav>

                        <TabContent activeTab={topBorderjustifyTab} className="text-muted">
                            <TabPane tabId="1" id="nav-border-top-home">
                                <div className="d-flex">
                                    <Systemlicense />
                                </div>
                            </TabPane>

                            <TabPane tabId="2" id="nav-border-top-profile">
                                <div className="d-flex">
                                    <SystemInformation />
                                </div>
                            </TabPane>

                            <TabPane tabId="3" id="nav-border-top-messages">
                                <div className="d-flex">
                                    <Systemstatus />
                                </div>
                            </TabPane>

                            <TabPane tabId="4" id="nav-border-top-settings">
                                <div className="d-flex">
                                    <Sfrestmen />
                                </div>
                            </TabPane>
                            <TabPane tabId="5" id="nav-border-top-settings">
                                <div className="d-flex">
                                    <SystemSlot />
                                </div>
                            </TabPane>
                            <TabPane tabId="6" id="nav-border-top-settings">
                                <div className="d-flex">
                                    <SystemMode />
                                </div>
                            </TabPane>
                            <TabPane tabId="7" id="nav-border-top-settings">
                                <div className="d-flex">
                                    <Sfcfg />
                                </div>
                            </TabPane>
                        </TabContent>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default OverviewIndex;