import React, { useState } from 'react';
import { Card, CardBody, Row, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import { useAdvancedPacketBroker } from '../Context/Context';
import '../styles/reactflow.css';
import MapRuleStatics from './MapStatics';
const DashboardOverview = ( ) => {
    const { EditMap, DashboardOverviewTab , setDashboardOverviewTab } = useAdvancedPacketBroker();

    return (
        <React.Fragment>
            <Card >
                <CardBody className='p-1'>
                    <div style={{ height: '100vh' }}>
                        <Nav tabs>
                        
                           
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
                           
                          
                                <TabPane tabId="mapRuleStatics">
                                    <Row>
                                        <MapRuleStatics />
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