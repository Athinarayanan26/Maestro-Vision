import React, { useState } from 'react';
import { Card, CardHeader, CardBody, Nav, NavItem, NavLink, TabContent, TabPane, Input, Row, Col, Button, Badge } from 'reactstrap';
import classnames from 'classnames';
import TCP_ENCAP_CommonConf from './TCP_ENCAP_Common/TCP_ENCAP_CommonConf';
import TCP_ENCAP_ServiceConf from './TCP_ENCAP_Services/TCPENCAPServiceConf';
import TCP_ENCAP_ServiceStats from './TCP_ENCAP_Services/TCPENCAPServiceStats';
import TCP_ENCAP_PanelConf from './TCP_ENCAP_Panel/TCPENCAPPanelConf';
import TCP_ENCAP_PanelStats from './TCP_ENCAP_Panel/TCPENCAPPanelStats';
const TCP_ENCPindex = () => {
    const [activeTab, setActiveTab] = useState('common');
    const [activeServiceTab, setActiveServiceTab] = useState('serviceconfig');
    const [activePanelTab, setActivePanelTab] = useState('panelconf');
    const [searchTerm, setSearchTerm] = useState('');
    const toggle = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    const toggleService = (tab) => {
        if (activeServiceTab !== tab) setActiveServiceTab(tab);
    };

    const togglePanel = (tab) => {
        if (activePanelTab !== tab) setActivePanelTab(tab);
    };

    return (
        <Card>
            <CardHeader>
                <Row className="align-items-center">

                    <Col md={9}>
                        <Nav pills className="nav-custom-outline nav-primary">
                            <NavItem 
                            >
                                <NavLink
                                    className={classnames({ active: activeTab === 'common' })}
                                    onClick={() => { toggle('common'); }}
                                >
                                    Common
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={classnames({ active: activeTab === 'service' })}
                                    onClick={() => { toggle('service'); }}
                                >
                                    Service
                                    {activeTab === 'service' && (
                                        <span className="ml-2 gap-1">
                                            <Button
                                                color='primary'
                                                size="sm"
                                                onClick={() => { toggleService('serviceconfig'); }}
                                                className={activeServiceTab === 'serviceconfig' ? 'bg-gradient' : 'btn-soft-primary'}
                                                style={{ cursor: 'pointer', marginRight: '10px' }}
                                            >
                                                Configuration
                                            </Button>
                                            <Button
                                                color='primary'
                                                size="sm"
                                                onClick={() => { toggleService('servicestatistics'); }}
                                                className={activeServiceTab === 'servicestatistics' ? 'bg-gradient' : 'btn-soft-primary'}
                                            >
                                                Statistics
                                            </Button>
                                        </span>
                                    )}
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={classnames({ active: activeTab === 'panel' })}
                                    onClick={() => { toggle('panel'); }}
                                >
                                    Panel
                                    {activeTab === 'panel' && (
                                        <span className="ml-2">
                                            <Button
                                                color='primary'
                                                onClick={() => { togglePanel('panelconf'); }}
                                                size="sm"
                                                    className={activePanelTab === 'panelconf' ? 'bg-gradient' : 'btn-soft-primary'}
                                                style={{ cursor: 'pointer', marginRight: '10px' }}
                                            >
                                                Configuration
                                            </Button>
                                            <Button
                                                color='primary'
                                                onClick={() => { togglePanel('panelstats'); }}
                                                size="sm"
                                                className={activePanelTab === 'panelstats' ? 'bg-gradient' : 'btn-soft-primary'}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                Statistics
                                            </Button>
                                        </span>
                                    )}
                                </NavLink>
                            </NavItem>
                        </Nav>
                    </Col>
                    <Col md={3}>
                        <Input
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Col>
                </Row>
            </CardHeader>
            <CardBody>
                <TabContent activeTab={activeTab}>
                    <TabPane tabId="common">
                        <TCP_ENCAP_CommonConf searchTerm={searchTerm} />
                    </TabPane>
                    <TabPane tabId="service">
                        <TabContent activeTab={activeServiceTab}>
                            <TabPane tabId="serviceconfig">
                                <TCP_ENCAP_ServiceConf searchTerm={searchTerm} />
                            </TabPane>
                            <TabPane tabId="servicestatistics">
                                <TCP_ENCAP_ServiceStats searchTerm={searchTerm} />
                            </TabPane>
                        </TabContent>
                    </TabPane>
                    <TabPane tabId="panel">
                        <TabContent activeTab={activePanelTab}>
                            <TabPane tabId="panelconf">
                                <TCP_ENCAP_PanelConf searchTerm={searchTerm} />
                            </TabPane>
                            <TabPane tabId="panelstats">
                                <TCP_ENCAP_PanelStats searchTerm={searchTerm} />
                            </TabPane>
                        </TabContent>
                    </TabPane>
                </TabContent>
            </CardBody>
        </Card>
    );
};

export default TCP_ENCPindex;
