import React, { useState } from 'react';
import { CardBody, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';
import { useAdvancedPacketBroker } from '../../Context/Context';
import Mapconfig from './mapConfig';
import RuleList from '../RuleConfig/RuleList';
import RuleStats from '../RuleConfig/RuleStatistics';
import RuleConfig from '../RuleConfig/RuleConfig';
import MapsnRuleList from '../../MapsnRuleOverview/MapList';
const MapConfiguration = ( ) => {
    const { EditMap, ConfTab, setConfTab } = useAdvancedPacketBroker();
    const [editingRuleId, setEditingRuleId] = useState(null);

    const cardHeaderToggle = (tab) => {
        if (ConfTab !== tab) {
            setConfTab(tab);
        }
    };
    const handleEditRule = (ruleId) => {
        setEditingRuleId(ruleId);
        setConfTab("2");
    };

    const handleAddRule = () => {
        setEditingRuleId(null);
        setConfTab("2");
    };

    return (
        <div>
                <div className="card-header align-items-center d-flex w-100 h-10">
                    <div className="flex-shrink-0 ms-2 ">
                        <Nav tabs className="nav justify-content-end nav-tabs-custom rounded card-header-tabs border-bottom-0">
                        <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "0" })} onClick={() => { cardHeaderToggle("0"); }}>
                                    Overview
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "1" })} onClick={() => { cardHeaderToggle("1"); }}>
                                    Map
                                </NavLink>
                            </NavItem>
                            {EditMap && (
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "2" })} onClick={() => { cardHeaderToggle("2"); }}>
                                    Filter Criteria
                                </NavLink>
                            </NavItem>
                            )}
                            {EditMap && (
                                <NavItem>
                                    <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "3" })} onClick={() => { cardHeaderToggle("3"); }}>                                       
                                            Filter Criteria Table                                       
                                    </NavLink>
                                </NavItem>
                            )}
                            {EditMap  && (
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "4" })} onClick={() => { cardHeaderToggle("4"); }}>
                                    Stats
                                </NavLink>
                            </NavItem>
                            )}
                           
                        </Nav>
                        
                    </div>
                </div>
                <CardBody className='p-2'>
                    <TabContent activeTab={ConfTab} className="text-muted">
                    <TabPane tabId="0" id="mapoverview">
                            <MapsnRuleList />
                        </TabPane> 
                       <TabPane tabId="1" id="mapconfig">
                            <Mapconfig />
                        </TabPane> 
                        {EditMap && (
                        <TabPane tabId="2" id="filterconfig">
                            {<RuleConfig ruleId={editingRuleId} />}
                        </TabPane>
                        )}
                        {EditMap && (
                        <TabPane tabId="3" id="filterconfigtable">
                            {<RuleList onEditRule={handleEditRule} onAddRule={handleAddRule} />}
                        </TabPane>
                        )}
                        {EditMap && (
                            <TabPane tabId="4" id="filterconfigstats">
                                <RuleStats />
                            </TabPane>
                        )}
                    </TabContent>
                </CardBody>
            
        </div>
    );
};

export default MapConfiguration;