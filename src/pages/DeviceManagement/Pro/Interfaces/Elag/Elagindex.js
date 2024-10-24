import React, { useState, useRef, useEffect } from 'react';
import { Col, Input, Button, Row, Nav, NavItem, NavLink, Popover, PopoverBody, FormGroup, Label } from 'reactstrap';
import { ToastContainer, toast } from 'react-toastify';
import ElagConf from './ElagConf';
import ElagStats from './ElagStats';

const ElagIndex = () => {
    const [activeTab, setActiveTab] = useState('stats');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewElagForm, setShowNewElagForm] = useState(false);
    const [counterCleared, setCounterCleared] = useState(false);
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState(3);
    const [isAutoRefreshOn, setIsAutoRefreshOn] = useState(true);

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

    const togglePopover = () => {
        setPopoverOpen(!popoverOpen);
    };

    const handleRefreshIntervalChange = (interval) => {
        if (interval === null) {
            setIsAutoRefreshOn(false);
            setRefreshInterval(null);
        } else {
            setRefreshInterval(interval);
            setIsAutoRefreshOn(true);
        }
    };

    const showToast = (response) => {
        if (response?.statusCode === 200) {
            toast.success("Operation successful", { toastId: "success-toast", pauseOnFocusLoss: false });
        } else {
            const errorMessage = JSON.parse(response?.message)?.errval || "Operation failed";
            toast.error(errorMessage, { toastId: "error-toast", pauseOnFocusLoss: false });
        }
    };

    return (
        <React.Fragment>
            <ToastContainer pauseOnFocusLoss={false} />
            <Col xl={12}>
                <Row className="mb-1">
                    <Col md={6} className="d-flex align-items-center">
                        <Nav pills className="nav-custom-outline nav-primary">
                            <NavItem>
                                <NavLink
                                    className={activeTab === 'stats' ? 'active' : ''}
                                    onClick={() => setActiveTab('stats')}
                                >
                                    Stats
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    className={activeTab === 'config' ? 'active' : ''}
                                    onClick={() => setActiveTab('config')}
                                >
                                    Config
                                </NavLink>
                            </NavItem>
                        </Nav>
                    </Col>
                    <Col md={6} className="d-flex justify-content-end align-items-center">
                        <Input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className="me-2"
                            style={{ width: '150px' }}
                        />
                        {activeTab === 'config' && (
                            !showNewElagForm ? (
                                <Button color="primary" onClick={handleAddElag} style={{ width: '100px' }}>
                                    Add ELAG
                                </Button>
                            ) : (
                                <Button color="primary" onClick={handleCancelAddElag} style={{ width: '100px' }}>
                                    Cancel
                                </Button>
                            )
                        )}
                        {activeTab === 'stats' && (
                            <>
                                <Button id="refreshSettingsBtn" color="primary" className='me-2'>
                                    <i className="ri-settings-2-line"></i>
                                </Button>
                                <Popover placement="left" isOpen={popoverOpen} target="refreshSettingsBtn" toggle={togglePopover}>
                                    <PopoverBody>
                                        <h6 className="mb-3">Refresh Timing</h6>
                                        <FormGroup check>
                                            <Label check>
                                                <Input 
                                                    type="radio" 
                                                    checked={!isAutoRefreshOn} 
                                                    onChange={() => handleRefreshIntervalChange(null)} 
                                                />{' '}
                                                Off
                                            </Label>
                                        </FormGroup>
                                        <FormGroup check>
                                            <Label check>
                                                <Input 
                                                    type="radio" 
                                                    checked={refreshInterval === 3} 
                                                    onChange={() => handleRefreshIntervalChange(3)} 
                                                />{' '}
                                                3 secs
                                            </Label>
                                        </FormGroup>
                                        <FormGroup check>
                                            <Label check>
                                                <Input 
                                                    type="radio" 
                                                    checked={refreshInterval === 5} 
                                                    onChange={() => handleRefreshIntervalChange(5)} 
                                                />{' '}
                                                5 secs
                                            </Label>
                                        </FormGroup>
                                        <FormGroup check>
                                            <Label check>
                                                <Input 
                                                    type="radio" 
                                                    checked={refreshInterval === 10} 
                                                    onChange={() => handleRefreshIntervalChange(10)} 
                                                />{' '}
                                                10 secs
                                            </Label>
                                        </FormGroup>
                                    </PopoverBody>
                                </Popover>
                                <Button color="primary" onClick={handleClearCounter} style={{ width: '130px' }}>
                                    Clear stats
                                </Button>
                            </>
                        )}
                    </Col>
                </Row>
                <div>
                    {activeTab === 'config' && (
                        <ElagConf
                            searchTerm={searchTerm}
                            showNewElagForm={showNewElagForm}
                            setShowNewElagForm={setShowNewElagForm}
                            showToast={showToast}
                        />
                    )}
                    {activeTab === 'stats' && (
                        <ElagStats
                            searchTerm={searchTerm}
                            counterCleared={counterCleared}
                            setCounterCleared={setCounterCleared}
                            refreshInterval={isAutoRefreshOn ? refreshInterval : null}
                            showToast={showToast}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default ElagIndex;
