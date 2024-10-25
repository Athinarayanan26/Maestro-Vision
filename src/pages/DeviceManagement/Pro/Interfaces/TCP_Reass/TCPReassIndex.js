import React, { useState } from 'react';
import classnames from 'classnames';
import { Col, Input, Button, Row, Nav, NavItem, NavLink, Popover, PopoverBody, FormGroup, Label } from 'reactstrap';
import TCPReassConf from './TCPReassConfig';
import TCPReassStats from './TCPReassStats';
import { ToastContainer } from 'react-toastify';

const TCPReassIndex = () => {
    const [activeTab, setActiveTab] = useState('stats');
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
            <ToastContainer autoClose={3000} pauseOnFocusLoss={false} pauseOnHover={true} />
            <Col xl={12}>
                <Row className="mb-3 align-items-center">
                    <Col md={6}>
                        <Nav pills className="nav-custom-outline nav-primary">
                            <NavItem>
                                <NavLink
                                    className={classnames({ active: activeTab === 'stats' })}
                                    onClick={() => setActiveTab('stats')}
                                >
                                    Stats
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={classnames({ active: activeTab === 'config' })}
                                    onClick={() => setActiveTab('config')}
                                >
                                    Config
                                </NavLink>
                            </NavItem>
                        </Nav>
                    </Col>
                    <Col md={6} className="d-flex justify-content-end">
                       
                        <Input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className='me-1'
                            style={{ width: '200px' }}
                        />
                         {activeTab === 'stats' && (
                            <>
                                <Button id="TCPReassRefreshSettingsBtn" color="primary" className="me-1">
                                    <i className="ri-refresh-line"></i>
                                </Button>
                                <Button color="primary" onClick={handleClearCounter}>
                                    <i className="ri-eraser-line"></i>
                                </Button>
                            </>
                        )}
                    </Col>
                </Row>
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
            </Col>
        </React.Fragment>
    );
};

export default TCPReassIndex;
