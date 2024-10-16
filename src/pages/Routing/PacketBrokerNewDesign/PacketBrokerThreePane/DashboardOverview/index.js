import React, { useState } from 'react';
import { Card, CardBody, Row, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import { useAdvancedPacketBroker } from '../Context/Context';
import '../styles/reactflow.css';
import MapRuleStatics from './MapStatics';
import MapInterfaceInNOut from '../ConfigPane/MapConfig/MapInterfaceInNOut';

const DashboardOverview = () => {
    const { EditMap } = useAdvancedPacketBroker();
    const [activeTab, setActiveTab] = useState('1');

    const toggle = tab => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    return (
        <React.Fragment>
            <Card>
                <CardBody className='p-1'>
                    <div style={{ height: '100vh' }}>
                        <Nav tabs>
                            <NavItem>
                                <NavLink
                                    className={activeTab === '1' ? 'active' : ''}
                                    onClick={() => toggle('1')}
                                >
                                Statistics
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={activeTab === '2' ? 'active' : ''}
                                    onClick={() => toggle('2')}
                                >
                                   Map Packet In/Out
                                </NavLink>
                            </NavItem>
                        </Nav>
                        <TabContent activeTab={activeTab}>
                            <TabPane tabId="1">
                                <Row>
                                    <MapRuleStatics />
                                </Row>
                            </TabPane>
                            <TabPane tabId="2">
                                <Row>
                                    <MapInterfaceInNOut />
                                </Row>
                            </TabPane>
                        </TabContent>
                    </div>
                </CardBody>
            </Card>
        </React.Fragment>
    );
};

export default DashboardOverview;