import React, { useState, useRef } from 'react';
import { Col, Input, Button, Row, Nav, NavItem, NavLink, UncontrolledTooltip, Spinner } from 'reactstrap';
import { ToastContainer, toast } from 'react-toastify';
import ElagConf from './ElagConf';
import ElagStats from './ElagStats';

const ElagIndex = () => {
    const [activeTab, setActiveTab] = useState('stats');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewElagForm, setShowNewElagForm] = useState(false);
    const [clearingSelected, setClearingSelected] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const elagStatsRef = useRef();

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleAddElag = () => {
        setShowNewElagForm(true);
    };

    const handleCancelAddElag = () => {
        setShowNewElagForm(false);
    };

    const handleClearSelected = async () => {
        if (elagStatsRef.current) {
            setClearingSelected(true);
            await elagStatsRef.current.clearSelectedElagStats();
            setClearingSelected(false);
        }
    };

    const handleRefresh = async () => {
        if (elagStatsRef.current) {
            setRefreshing(true);
            try {
                await elagStatsRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing ELAG stats:", error);
                toast.error("Failed to refresh ELAG stats", { 
                    toastId: "refresh-error-toast", 
                    pauseOnFocusLoss: false 
                });
            } finally {
                setRefreshing(false);
            }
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
                                <Button color="success" onClick={handleAddElag} >
                                    <i className="ri-add-line"></i>
                                </Button>
                            ) : (
                                <Button color="danger" onClick={handleCancelAddElag} >
                                    <i className="ri-close-line"></i>
                                </Button>
                            )
                        )}
                        {activeTab === 'stats' && (
                            <>
                                <Button 
                                    id="refreshStatsBtn" 
                                    color="primary" 
                                    className='me-2'
                                    onClick={handleRefresh}
                                    disabled={refreshing}
                                >
                                    {refreshing ? (
                                        <Spinner size="sm" />
                                    ) : (
                                        <i className="ri-refresh-line"></i>
                                    )}
                                </Button>
                                <UncontrolledTooltip placement="bottom" target="refreshStatsBtn">
                                    Refresh ELAG stats
                                </UncontrolledTooltip>
                                <Button 
                                    color="warning" 
                                    id="clearSelectedStatsBtn" 
                                    onClick={handleClearSelected} 
                                    className='me-2'
                                    disabled={clearingSelected}
                                >
                                    {clearingSelected ? <Spinner size="sm" /> : <i className="ri-eraser-line"></i>}
                                </Button>
                                <UncontrolledTooltip placement="bottom" target="clearSelectedStatsBtn">
                                    Clear selected ELAG stats
                                </UncontrolledTooltip>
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
                            ref={elagStatsRef}
                            searchTerm={searchTerm}
                            showToast={showToast}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default ElagIndex;
