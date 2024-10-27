import React, { useState } from 'react';
import {  Nav, NavItem, NavLink, TabContent, TabPane, Input, Row, Col } from 'reactstrap';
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
        <React.Fragment>
            
                <Row className="align-items-center mb-2 mt-2">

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
                    <Col md={3}>
                        <Input
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Col>
                </Row>
            <TabContent activeTab={activeTab}>
                <TabPane tabId="global">
                    <TCPIP_Global searchTerm={searchTerm} />
                    <TCPIP_Common searchTerm={searchTerm} />
                </TabPane>
                <TabPane tabId="config">
                    <TCPIP_Config searchTerm={searchTerm} />
                </TabPane>
            </TabContent>
        </React.Fragment>
    );
};

export default TCPIPIndex;
