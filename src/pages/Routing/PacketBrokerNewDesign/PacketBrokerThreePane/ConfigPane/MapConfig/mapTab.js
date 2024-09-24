import React, { useState } from 'react';
import { CardBody, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap';
import classnames from 'classnames';
import { useAdvancedPacketBroker } from '../../Context/Context';
import Mapconfig from './mapConfig';
import RuleList from '../RuleConfig/RuleList';
import RuleStats from '../RuleConfig/RuleStatistics';
import RuleConfig from '../RuleConfig/RuleConfig';
import GroupConfig from '../ACLConfig/GroupConfig';
import ACLRuleConfig from '../ACLConfig/ACLRuleConfig';
import ACLRuleList from '../ACLConfig/ACLRuleList';
const MapConfiguration = () => {
    const { EditMap, ConfTab, setConfTab, selectedDeviceOSVersion } = useAdvancedPacketBroker();
    const [editingRuleId, setEditingRuleId] = useState(null);

    const cardHeaderToggle = (tab) => {
        if (ConfTab !== tab) {
            setConfTab(tab);
        }
    };
    const handleEditRule = (ruleId) => {
        setEditingRuleId(ruleId);
        setConfTab("FilterCriteria");
    };

    const handleAddRule = () => {
        setEditingRuleId(null);
        setConfTab("FilterCriteria");
    };

    return (
        <div>
            <div className="card-header align-items-center d-flex w-100 h-10">
                <div className="flex-shrink-0 ms-2 ">
                    <Nav tabs className="nav justify-content-end nav-tabs-custom rounded card-header-tabs border-bottom-0">

                        {selectedDeviceOSVersion !== 'OCTEONTX' && (
                            <>
                                <NavItem>
                                    <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "MapConfig" })} onClick={() => { cardHeaderToggle("MapConfig"); }}>
                                        Map
                                    </NavLink>
                                </NavItem>
                                {EditMap && (
                                    <NavItem>
                                        <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "FilterCriteria" })} onClick={() => { cardHeaderToggle("FilterCriteria"); }}>
                                            Filter Criteria
                                        </NavLink>
                                    </NavItem>
                                )}
                                {EditMap && (
                                    <NavItem>
                                        <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "FilterCriteriaTable" })} onClick={() => { cardHeaderToggle("FilterCriteriaTable"); }}>
                                            Filter Criteria Table
                                        </NavLink>
                                    </NavItem>
                                )}
                                {EditMap && (
                                    <NavItem>
                                        <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "FilterStats" })} onClick={() => { cardHeaderToggle("FilterStats"); }}>
                                            Stats
                                        </NavLink>
                                    </NavItem>
                                )}
                            </>
                        )}
                        {selectedDeviceOSVersion === 'OCTEONTX' && (
                            <>
                                <NavItem>
                                    <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "GroupConfig" })} onClick={() => { cardHeaderToggle("GroupConfig"); }}>
                                        Group
                                    </NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "ACLRuleConfig" })} onClick={() => { cardHeaderToggle("ACLRuleConfig"); }}>
                                        Rule
                                    </NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink style={{ cursor: "pointer" }} className={classnames({ active: ConfTab === "ACLRuleList" })} onClick={() => { cardHeaderToggle("ACLRuleList"); }}>
                                        Rule List
                                    </NavLink>
                                </NavItem>

                            </>
                        )}

                    </Nav>
                </div>
            </div>
            <CardBody className='p-2'>
                <TabContent activeTab={ConfTab} className="text-muted">
                    {selectedDeviceOSVersion !== 'OCTEONTX' && (
                        <>
                            <TabPane tabId="MapConfig" id="mapconfig">
                                <Mapconfig />
                            </TabPane>
                            {EditMap && (
                                <TabPane tabId="FilterCriteria" id="filterconfig">
                                    {<RuleConfig ruleId={editingRuleId} />}
                                </TabPane>
                            )}
                            {EditMap && (
                                <TabPane tabId="FilterCriteriaTable" id="filterconfigtable">
                                    {<RuleList onEditRule={handleEditRule} onAddRule={handleAddRule} />}
                                </TabPane>
                            )}
                            {EditMap && (
                                <TabPane tabId="FilterStats" id="filterconfigstats">
                                    <RuleStats />
                                </TabPane>
                            )}
                        </>
                    )}
                    {selectedDeviceOSVersion === 'OCTEONTX' && (
                        <>
                            <TabPane tabId="GroupConfig" id="GroupConfig">
                                <GroupConfig />
                            </TabPane>
                            <TabPane tabId="ACLRuleConfig" id="ACLRuleConfig">
                                <ACLRuleConfig />
                            </TabPane>
                            <TabPane tabId="ACLRuleList" id="ACLRuleList">
                                <GroupConfig />
                            </TabPane>
                        </>
                    )}
                </TabContent>
            </CardBody>
        </div>
    );
};

export default MapConfiguration;