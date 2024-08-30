import React, { useState } from 'react';
import { Card, CardBody, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import { useAdvancedPacketBroker } from '../Context/Context';
import '../styles/reactflow.css';
import MapsnRuleList from './MapList';
import MapRuleStatics from './MapStatics';
const DashboardOverview = ( ) => {
    const { EditMap, DashboardOverviewTab , setDashboardOverviewTab } = useAdvancedPacketBroker();

    return (
        <React.Fragment>
            <Card >
                <CardBody className='p-1'>
                    <div style={{ height: '100vh' }}>
                        <Nav tabs>
                        
                            <NavItem>
                                <NavLink
                                    href="#"
                                    onClick={() => setDashboardOverviewTab('mapsnRuleList')}
                                    active={DashboardOverviewTab === 'mapsnRuleList'}
                                >
                                    Overview
                                </NavLink>
                            </NavItem>
                            {EditMap && (
                                <NavItem>
                                    <NavLink
                                        href="#"
                                        onClick={() => setDashboardOverviewTab('mapRuleStatics')}

                                        active={DashboardOverviewTab === 'mapRuleStatics'}
                                    >
                                        Statistics
                                    </NavLink>
                                </NavItem>
                            )}
                        </Nav>
                        <TabContent activeTab={DashboardOverviewTab}>
                            <TabPane tabId="mapsnRuleList">
                                <Row>
                                    <MapsnRuleList />
                                </Row>
                            </TabPane>
                            {EditMap && (
                                <TabPane tabId="mapRuleStatics">
                                    <Row>
                                        <MapRuleStatics />
                                    </Row>
                                </TabPane>
                            )}
                        </TabContent>
                    </div>
                </CardBody>
            </Card>
        </React.Fragment>
    );
};

export default DashboardOverview;