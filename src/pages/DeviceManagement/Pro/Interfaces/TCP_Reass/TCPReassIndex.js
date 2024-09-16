import React, { useState, useRef } from 'react';
import classnames from 'classnames';
import { Col, Card, CardBody, Input, Button, Row, Nav, NavItem, NavLink } from 'reactstrap';
import TCPReassConf from './TCPReassConfig';
import TCPReassStats from './TCPReassStats';

const TCPReassIndex = () => {
    const [activeTab, setActiveTab] = useState('config');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewTCPReassForm, setShowNewTCPReassForm] = useState(false);
    const [counterCleared, setCounterCleared] = useState(false);
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };
    const handleClearCounter = () => {
        setCounterCleared(true);
    };

    return (
        <React.Fragment>
            <Col xl={12}>
                <Card>
                    <CardBody>
                        <Row className="mb-3 align-items-center">
                            <Col md={3}>
                                <Input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                            </Col>
                            
                            {activeTab === 'stats' && (
                                <Col md={3}>
                                    <Button color="secondary" onClick={handleClearCounter}>
                                       clear counters
                                    </Button>
                                </Col>
                            )}
                            <Col md={3}>
                                <Nav pills className="nav-custom-outline nav-primary">
                                    <NavItem >
                                        <NavLink
                                            className={classnames({ active: activeTab === 'config' })}
                                            onClick={() => setActiveTab('config')}
                                        >
                                            <i className="ri-settings-4-line"></i> Config
                                        </NavLink>
                                    </NavItem>
                                    <NavItem >
                                        <NavLink
                                                                                    className={classnames({ active: activeTab === 'stats' })}
                                            onClick={() => setActiveTab('stats')}
                                        >
                                            <i className="ri-bar-chart-line"></i> Stats
                                        </NavLink>
                                    </NavItem>
                                </Nav>
                            </Col>
                        </Row>
                        <hr />
                        <div>
                            {activeTab === 'config' && (
                                <TCPReassConf 
                                    searchTerm={searchTerm} 
                                    showNewTCPReassForm={showNewTCPReassForm}
                                    setShowNewTCPReassForm={setShowNewTCPReassForm}
                                />
                            )}
                            {activeTab === 'stats' && (
                                <TCPReassStats
                                    searchTerm={searchTerm} 
                                    counterCleared={counterCleared}
                                    setCounterCleared={setCounterCleared}
                                />
                            )}
                        </div>
                    </CardBody>
                </Card>
            </Col>
        </React.Fragment>
    );
};

export default TCPReassIndex;
