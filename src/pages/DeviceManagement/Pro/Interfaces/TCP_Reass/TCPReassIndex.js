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
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState(3);
    const [isAutoRefreshOn, setIsAutoRefreshOn] = useState(true);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleClearCounter = () => {
        setCounterCleared(true);
    };

    const togglePopover = () => setPopoverOpen(!popoverOpen);

    const handleRefreshIntervalChange = (interval) => {
        setRefreshInterval(interval);
        setIsAutoRefreshOn(interval !== null);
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
                                    <i className="ri-settings-4-line"></i>
                                </Button>
                                <Popover placement="bottom" isOpen={popoverOpen} target="TCPReassRefreshSettingsBtn" toggle={togglePopover}>
                                    <PopoverBody>
                                        <FormGroup tag="fieldset">
                                            <FormGroup check>
                                                <Label check>
                                                    <Input type="radio" name="refreshInterval" checked={!isAutoRefreshOn} onChange={() => handleRefreshIntervalChange(null)} />{' '}
                                                    Off
                                                </Label>
                                            </FormGroup>
                                            <FormGroup check>
                                                <Label check>
                                                    <Input type="radio" name="refreshInterval" checked={refreshInterval === 3} onChange={() => handleRefreshIntervalChange(3)} />{' '}
                                                    3 secs
                                                </Label>
                                            </FormGroup>
                                            <FormGroup check>
                                                <Label check>
                                                    <Input type="radio" name="refreshInterval" checked={refreshInterval === 5} onChange={() => handleRefreshIntervalChange(5)} />{' '}
                                                    5 secs
                                                </Label>
                                            </FormGroup>
                                            <FormGroup check>
                                                <Label check>
                                                    <Input type="radio" name="refreshInterval" checked={refreshInterval === 10} onChange={() => handleRefreshIntervalChange(10)} />{' '}
                                                    10 secs
                                                </Label>
                                            </FormGroup>
                                        </FormGroup>
                                    </PopoverBody>
                                </Popover>
                                <Button color="primary" onClick={handleClearCounter}>
                                    Clear Stats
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
                            refreshInterval={isAutoRefreshOn ? refreshInterval : null}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default TCPReassIndex;
