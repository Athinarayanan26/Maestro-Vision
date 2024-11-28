import React, { useState, useRef } from 'react';
import {  Nav, NavItem, NavLink, TabContent, TabPane, Row, Col, Button, UncontrolledTooltip } from 'reactstrap';
import TCP_ENCAP_CommonConf from './TCP_ENCAP_Common/TCP_ENCAP_CommonConf';
import TCP_ENCAP_ServiceConf from './TCP_ENCAP_Services/TCPENCAPServiceConf';
import TCP_ENCAP_ServiceStats from './TCP_ENCAP_Services/TCPENCAPServiceStats';
import TCP_ENCAP_PanelConf from './TCP_ENCAP_Panel/TCPENCAPPanelConf';
import TCP_ENCAP_PanelStats from './TCP_ENCAP_Panel/TCPENCAPPanelStats';
import {getActiveTabStyle, iconStyles, buttonStyles } from '../../CommonStyle';

const TCP_ENCPindex = () => {
    document.title = "MV-NMS | TCP Encapsulation";
    const [activeTab, setActiveTab] = useState('common');
    const commonConfRef = useRef(null);
    const serviceConfRef = useRef(null);
    const panelConfRef = useRef(null);
    const panelStatsRef = useRef(null);
    const serviceStatsRef = useRef(null);

    const toggle = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    const handleRefresh = () => {
        switch (activeTab) {
            case 'common':
                commonConfRef.current?.fetchData();
                break;
            case 'serviceconfig':
                serviceConfRef.current?.fetchData();
                break;
            case 'panelconf':
                panelConfRef.current?.fetchData();
                break;
            case 'panelstats':
                panelStatsRef.current?.fetchData();
                break;
            case 'servicestatistics':
                serviceStatsRef.current?.fetchData();
                break;
            default:
                break;
        }
    };

    return (
        <React.Fragment>
            <Row className="align-items-center mt-2">
                <Col md={12}>
                    <div className="d-flex align-items-center justify-content-end mb-2">
                        <Button
                            id="refreshBtn"
                            className="me-2"
                            style={{...buttonStyles.iconButton, ...buttonStyles.refreshButton}}
                            onClick={handleRefresh}
                        >
                            <i className="ri-refresh-line" style={iconStyles.base}></i>
                        </Button>
                        <UncontrolledTooltip target="refreshBtn">
                            Refresh Data
                        </UncontrolledTooltip>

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
                                <span className="me-2">Server:</span>
                           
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
                                <span className="me-2">Interface:</span>
                          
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
                    <TCP_ENCAP_CommonConf ref={commonConfRef} />
                </TabPane>
                <TabPane tabId="serviceconfig">
                    <TCP_ENCAP_ServiceConf ref={serviceConfRef} />
                </TabPane>
                <TabPane tabId="servicestatistics">
                    <TCP_ENCAP_ServiceStats ref={serviceStatsRef} />
                </TabPane>
                <TabPane tabId="panelconf">
                    <TCP_ENCAP_PanelConf ref={panelConfRef} />
                </TabPane>
                <TabPane tabId="panelstats">
                    <TCP_ENCAP_PanelStats ref={panelStatsRef} />
                </TabPane>
            </TabContent>

        </React.Fragment>
    );
};

export default TCP_ENCPindex;
