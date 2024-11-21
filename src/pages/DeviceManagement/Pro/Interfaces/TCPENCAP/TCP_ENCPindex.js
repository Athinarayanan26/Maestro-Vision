import React, { useState } from 'react';
import { Card, CardHeader, CardBody, Nav, NavItem, NavLink, TabContent, TabPane, Row, Col, Divider } from 'reactstrap';
import classnames from 'classnames';
import TCP_ENCAP_CommonConf from './TCP_ENCAP_Common/TCP_ENCAP_CommonConf';
import TCP_ENCAP_ServiceConf from './TCP_ENCAP_Services/TCPENCAPServiceConf';
import TCP_ENCAP_ServiceStats from './TCP_ENCAP_Services/TCPENCAPServiceStats';
import TCP_ENCAP_PanelConf from './TCP_ENCAP_Panel/TCPENCAPPanelConf';
import TCP_ENCAP_PanelStats from './TCP_ENCAP_Panel/TCPENCAPPanelStats';
import { deviceComponentStyles, layoutStyles, getActiveTabStyle, iconStyles } from '../../CommonStyle';

const TCP_ENCPindex = () => {
    const [activeTab, setActiveTab] = useState('common');

    const toggle = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    return (
        <React.Fragment>
            <Row className="align-items-center mt-2">
                <Col md={12}>
                    <div className="d-flex align-items-center justify-content-end mb-2">

                        <Nav pills className="nav-custom-outline nav-primary d-flex flex-row gap-3 cursor-pointer">
                            <NavItem>
                                <NavLink
                                    style={getActiveTabStyle(activeTab === 'common')}
                                    onClick={() => toggle('common')}
                                >
                                    <i className="ri-settings-4-line me-1" style={iconStyles.base}></i>
                                    Common
                                </NavLink>
                            </NavItem>

                            <div className="border-end mx-2"></div>

                            <div className="d-flex align-items-center">
                                <span className="me-2">Service:</span>
                           
                                <NavItem className="me-2">
                                    <NavLink
                                        style={getActiveTabStyle(activeTab === 'servicestatistics')}
                                        onClick={() => toggle('servicestatistics')}
                                    >
                                        <i className="ri-bar-chart-line me-1" style={iconStyles.base}></i>
                                        Stats
                                    </NavLink>
                                </NavItem>
                                <NavItem >
                                    <NavLink
                                        style={getActiveTabStyle(activeTab === 'serviceconfig')}
                                        onClick={() => toggle('serviceconfig')}
                                    >
                                        <i className="ri-settings-4-line me-1" style={iconStyles.base}></i>
                                        Config
                                    </NavLink>
                                </NavItem>
                            </div>

                            <div className="border-end mx-2"></div>

                            <div className="d-flex align-items-center">
                                <span className="me-2">Panel:</span>
                          
                                <NavItem className="me-2">
                                    <NavLink
                                        style={getActiveTabStyle(activeTab === 'panelstats')}
                                        onClick={() => toggle('panelstats')}
                                    >
                                        <i className="ri-bar-chart-line me-1" style={iconStyles.base}></i>
                                        Stats
                                    </NavLink>
                                </NavItem>
                                      <NavItem >
                                    <NavLink
                                        style={getActiveTabStyle(activeTab === 'panelconf')}
                                        onClick={() => toggle('panelconf')}
                                    >
                                        <i className="ri-settings-4-line me-1" style={iconStyles.base}></i>
                                        Config
                                    </NavLink>
                                </NavItem>
                            </div>
                        </Nav>
                    </div>
                </Col>
            </Row>


            <TabContent activeTab={activeTab}>
                <TabPane tabId="common">
                    <TCP_ENCAP_CommonConf />
                </TabPane>
                <TabPane tabId="serviceconfig">
                    <TCP_ENCAP_ServiceConf />
                </TabPane>
                <TabPane tabId="servicestatistics">
                    <TCP_ENCAP_ServiceStats />
                </TabPane>
                <TabPane tabId="panelconf">
                    <TCP_ENCAP_PanelConf />
                </TabPane>
                <TabPane tabId="panelstats">
                    <TCP_ENCAP_PanelStats />
                </TabPane>
            </TabContent>

        </React.Fragment>
    );
};

export default TCP_ENCPindex;
