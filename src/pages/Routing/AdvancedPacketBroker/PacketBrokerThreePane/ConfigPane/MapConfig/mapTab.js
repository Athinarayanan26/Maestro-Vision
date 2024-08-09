import React, { useState, useEffect } from 'react';
import { Col,Row, Card, CardBody, Nav, NavItem, NavLink, TabContent, TabPane, Button, Badge } from 'reactstrap';
import classnames from 'classnames';
import SimpleBar from 'simplebar-react';
import { useAdvancedPacketBroker } from '../../Context/Context';
import Mapconfig from './mapConfig';
import RuleList from '../RuleConfig/RuleList';
import RuleStats from '../RuleConfig/RuleStatistics';
import RuleConfig from '../RuleConfig/RuleConfig';
const MapTab = ({ onCloseMapConfig }) => {
    const { EditMap, setEditMap , showRuleConfig , setShowRuleConfig , cardHeaderTab , setCardHeaderTab , setCollapseConfigPane , collapseConfigPane } = useAdvancedPacketBroker();
    const [editingRuleId, setEditingRuleId] = useState(null);

    const cardHeaderToggle = (tab) => {
        if (cardHeaderTab !== tab) {
            setCardHeaderTab(tab);
        }
    };
    const handleEditRule = (ruleId) => {
        setEditingRuleId(ruleId);
        setShowRuleConfig(true);
    };

    const handleAddRule = () => {
        setEditingRuleId(null);
        setShowRuleConfig(true);
    };

    const handleCloseEdit = () => {
        setEditingRuleId(null);
        setShowRuleConfig(false);
       // setEditMap(null);
    };

    const handleClose = () => {
        setCollapseConfigPane(!collapseConfigPane)
        setEditMap(null);
        setCardHeaderTab("1");

    }
    return (
        <div>
            <SimpleBar style={{ maxHeight: "100vh" }}>
                <div className="card-header align-items-center d-flex w-100 h-10">
                    <div className="flex-shrink-0 ms-2 ">
                        <Nav tabs className="nav justify-content-end nav-tabs-custom rounded card-header-tabs border-bottom-0">
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} >
                                    <span onClick={onCloseMapConfig}><i className="ri-search-line"></i></span> 
                                    {/* <i className="ri-arrow-go-back-line"/> */}
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: cardHeaderTab === "1" })} onClick={() => { cardHeaderToggle("1"); }}>
                                    Map
                                </NavLink>
                            </NavItem>
                            {EditMap?.mapId && (
                                <NavItem>
                                    <NavLink style={{ cursor: "pointer" }} className={classnames({ active: cardHeaderTab === "2" })} onClick={() => { cardHeaderToggle("2"); }}>
                                        {showRuleConfig ? (
                                            <div>
                                                    <Button size="sm" className='btn-danger' onClick={handleCloseEdit}>close</Button>
                                            </div>
                                        ) : (
                                            // <i className='ri-table-2' />
                                            'Filter Criteria'
                                        )}
                                    </NavLink>
                                </NavItem>
                            )}
                            <NavItem>
                                <NavLink style={{ cursor: "pointer" }} className={classnames({ active: cardHeaderTab === "3" })} onClick={() => { cardHeaderToggle("3"); }}>
                                {/* <i className='ri-bar-chart-horizontal-fill' /> */}Stats
                                </NavLink>
                            </NavItem>
                            {/* <NavItem>
                                <NavLink  onClick={handleClose}>
                                    close
                                </NavLink>
                            </NavItem> */}
                        </Nav>
                        {/* <div className='closemapconfig' onClick={handleClose}> 
                        <i className="ri-close-fill"></i>
                        </div> */}
                    </div>
                </div>
                <CardBody className='p-2'>
                    <TabContent activeTab={cardHeaderTab} className="text-muted">
                        <TabPane tabId="1" id="home2">
                            <Mapconfig />
                        </TabPane>
                        <TabPane tabId="2" id="profile2">
                            {showRuleConfig ? <RuleConfig ruleId={editingRuleId} /> : <RuleList onEditRule={handleEditRule} onAddRule={handleAddRule} />}
                        </TabPane>
                        <TabPane tabId="3" id="profile2">
                            <RuleStats />
                        </TabPane>
                    </TabContent>
                </CardBody>
            </SimpleBar>
            {/* <Row>
                <Col><Mapconfig /></Col>
                <Col>{showRuleConfig ? <RuleConfig ruleId={editingRuleId} /> : <RuleList onEditRule={handleEditRule} onAddRule={handleAddRule} />}</Col>
                <Col><RuleStats /></Col>
            </Row>
                             */}
                            
                       
                            
        </div>
    );
};

export default MapTab;