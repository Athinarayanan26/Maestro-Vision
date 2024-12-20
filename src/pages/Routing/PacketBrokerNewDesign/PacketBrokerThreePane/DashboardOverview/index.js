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
                    <div style={{ height: '100vh' }} >
                        <Nav className='gap-2 align-items-center' >
                            <NavItem>
                                <NavLink
                                    className={activeTab === '1' ? 'active' : ''}
                                    onClick={() => toggle('1')}
                                    style={{
                                        height: '28px',
                                        padding: '0 10px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '6px',
                                        borderRadius: '4px',
                                        background: activeTab === '1' ? '#f0f7ff' : 'transparent',
                                        border: `1px solid ${activeTab === '1' ? '#0d6efd' : '#e0e0e0'}`,
                                        color: activeTab === '1' ? '#0d6efd' : '#666',
                                        fontSize: '13px',
                                        fontWeight: activeTab === '1' ? '500' : '400'
                                    }}
                                >
                                    <i className="ri-bar-chart-line" style={{ fontSize: '14px' }}></i>
                                    <span>Statistics</span>
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={activeTab === '2' ? 'active' : ''}
                                    onClick={() => toggle('2')}
                                    style={{
                                        height: '28px',
                                        padding: '0 10px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '6px',
                                        borderRadius: '4px',
                                        background: activeTab === '2' ? '#f0f7ff' : 'transparent',
                                        border: `1px solid ${activeTab === '2' ? '#0d6efd' : '#e0e0e0'}`,
                                        color: activeTab === '2' ? '#0d6efd' : '#666',
                                        fontSize: '13px',
                                        fontWeight: activeTab === '2' ? '500' : '400'
                                    }}
                                >
                                    <i className="ri-settings-3-line" style={{ fontSize: '14px' }}></i>
                                    <span>Map Packet In/Out</span>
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