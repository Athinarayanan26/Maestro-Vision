import React, { useState } from 'react';
import { Card, CardHeader, CardBody, Nav, NavItem, NavLink, TabContent, TabPane, Input, Row, Col } from 'reactstrap';
import classnames from 'classnames';
import TCPIP_Common from './TCPIP_Common';
import TCPIP_Config from './TCPIP_Config';
import TCPIP_Global from './TCPIP_Global';

const TCPIPIndex = () => {
    const [activeTab, setActiveTab] = useState('global');
    const [searchTerm, setSearchTerm] = useState('');
    const toggle = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    return (
        <Card>
            <CardHeader>
                <Row className="align-items-center">
                    <Col md={3}>
                        <Input
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Col>
                    <Col md={9}>
                        <Nav pills className="nav-custom-outline nav-primary">
                            <NavItem>
                                <NavLink
                                    className={classnames({ active: activeTab === 'global' })}
                                    onClick={() => { toggle('global'); }}
                                >
                                    Common & Global

                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={classnames({ active: activeTab === 'config' })}
                                    onClick={() => { toggle('config'); }}
                                >
                                    Configuration

                                </NavLink>
                            </NavItem>
                        </Nav>
                    </Col>
                </Row>
            </CardHeader>
            <CardBody>
                <TabContent activeTab={activeTab}>
                    <TabPane tabId="global">
                        <TCPIP_Common searchTerm={searchTerm} />
                        <TCPIP_Global searchTerm={searchTerm} />
                    </TabPane>
                    <TabPane tabId="config">
                        <TCPIP_Config searchTerm={searchTerm} />
                    </TabPane>
                </TabContent>
            </CardBody>
        </Card>
    );
};

export default TCPIPIndex;
