import React, { useState, useRef } from 'react';
import { Col, Card, CardBody, Input, Button, Row, Nav, NavItem, NavLink } from 'reactstrap';
import ElagConf from './ElagConf';
import ElagStats from './ElagStats';

const ElagIndex = () => {
    const [activeTab, setActiveTab] = useState('config');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewElagForm, setShowNewElagForm] = useState(false);
    const elagStatsRef = useRef();
    const [counterCleared, setCounterCleared] = useState(false);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleAddElag = () => {
        setShowNewElagForm(true);
    };

    const handleCancelAddElag = () => {
        setShowNewElagForm(false);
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
                            {activeTab === 'config' && (
                                <Col md={3}>
                                    {!showNewElagForm ? (
                                        <Button color="primary" onClick={handleAddElag}>
                                            <i className="ri-add-line"></i>
                                        </Button>
                                    ) : (
                                        <Button color="secondary" onClick={handleCancelAddElag}>
                                            <i className="ri-close-line"></i>
                                        </Button>
                                    )}
                                </Col>
                            )}
                            {activeTab === 'stats' && (
                                <Col md={3}>
                                    <Button color="secondary" onClick={handleClearCounter}>
                                       clear counters
                                    </Button>
                                </Col>
                            )}
                            <Col md={3}>
                                <Nav pills className="nav-custom-outline nav-primary">
                                    <NavItem>
                                        <NavLink
                                            className={activeTab === 'config' ? 'active' : ''}
                                            onClick={() => setActiveTab('config')}
                                        >
                                            <i className="ri-settings-4-line"></i> Config
                                        </NavLink>
                                    </NavItem>
                                    <NavItem>
                                        <NavLink
                                            className={activeTab === 'stats' ? 'active' : ''}
                                            onClick={() => setActiveTab('stats')}
                                        >
                                            <i className="ri-bar-chart-line"></i> Stats
                                        </NavLink>
                                    </NavItem>
                                </Nav>
                            </Col>
                        </Row>
                        <div>
                            {activeTab === 'config' && (
                                <ElagConf 
                                    searchTerm={searchTerm} 
                                    showNewElagForm={showNewElagForm}
                                    setShowNewElagForm={setShowNewElagForm}
                                />
                            )}
                            {activeTab === 'stats' && (
                                <ElagStats 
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

export default ElagIndex;
