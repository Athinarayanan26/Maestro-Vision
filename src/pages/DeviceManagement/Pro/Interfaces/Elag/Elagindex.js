import React, { useState, useRef } from 'react';
import { Col, Input, Button, Row, Nav, NavItem, NavLink, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import ElagConf from './ElagConf';
import ElagStats from './ElagStats';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';
const ElagIndex = () => {
    document.title = "MV-NMS | Elag";
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('stats');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewElagForm, setShowNewElagForm] = useState(false);
    const [clearingSelected, setClearingSelected] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingConfig, setRefreshingConfig] = useState(false);
    const elagConfigRef = useRef();
    const elagStatsRef = useRef();

    const handleRefreshConfig = async () => {
        if (elagConfigRef.current) {
            setRefreshingConfig(true);
            try {
                await elagConfigRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing ELAG config:", error);
                toast.error("Failed to refresh ELAG config", {
                    toastId: "refresh-config-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setRefreshingConfig(false);
            }
        }
    };


    const toggleView = () => {
        setActiveTab(activeTab === 'stats' ? 'config' : 'stats');
    };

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
            <Col style={{ marginTop: "10px" }} xl={12}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '4px',
                    padding: '4px 8px',
                    background: '#fff',
                    right: '0',
                    borderRadius: '6px',
                    height: '40px'
                }}>

                        {/* Stats Button */}
                        <Button
                        id="statsTab"
                        onClick={() => setActiveTab('stats')}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: activeTab === 'stats' ? '#f0f7ff' : 'transparent',
                            border: `1px solid ${activeTab === 'stats' ? '#0d6efd' : '#e0e0e0'}`,
                            color: activeTab === 'stats' ? '#0d6efd' : '#666',
                            fontSize: '13px',
                            fontWeight: activeTab === 'stats' ? '500' : '400'
                        }}
                    >
                        <i className="ri-bar-chart-line" style={{ fontSize: '14px' }}></i>
                        <span>Stats</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="statsTab">
                        Stats
                    </UncontrolledTooltip>
                    
                    {/* Config Button */}
                    <Button
                        id="configTab"
                        onClick={() => setActiveTab('config')}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: activeTab === 'config' ? '#f0f7ff' : 'transparent',
                            border: `1px solid ${activeTab === 'config' ? '#0d6efd' : '#e0e0e0'}`,
                            color: activeTab === 'config' ? '#0d6efd' : '#666',
                            fontSize: '13px',
                            fontWeight: activeTab === 'config' ? '500' : '400'
                        }}
                    >
                        <i className="ri-settings-3-line" style={{ fontSize: '14px' }}></i>
                        <span>Config</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="configTab" >
                       Config
                    </UncontrolledTooltip>
    
                
    
                    {/* Divider */}
                    <div style={{
                        width: '1px',
                        height: '20px',
                        background: '#e0e0e0',
                        margin: '0 4px'
                    }}></div>

                    {/* Refresh Button */}
                   
                        <div>
                            <Button
                                id="refreshButton"
                                onClick={activeTab === 'stats' ? handleRefresh : handleRefreshConfig}
                                disabled={activeTab === 'stats' ? refreshing : refreshingConfig}
                                style={{
                                    width: '28px',
                                    height: '28px',
                                    padding: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '4px',
                                    background: '#e6f3ff',
                                    border: '1px solid #0d6efd',
                                    color: '#0d6efd'
                                }}
                            >
                                {(activeTab === 'stats' ? refreshing : refreshingConfig) ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="refreshButton">
                                Refresh {activeTab === 'stats' ? 'Stats' : 'Config'}
                            </UncontrolledTooltip>
                        </div>
                   


                    {/* Config view button */}
                    {activeTab === 'config' && (
                        isAdmin && (
                            <>
                                <Button
                                    id="configActionBtn"
                                    onClick={!showNewElagForm ? handleAddElag : handleCancelAddElag}
                                    style={{
                                        width: '28px',
                                        height: '28px',
                                        padding: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '4px',
                                        background: !showNewElagForm ? '#e6fff0' : '#ffe6e6',
                                        border: `1px solid ${!showNewElagForm ? '#10b981' : '#ef4444'}`,
                                        color: !showNewElagForm ? '#10b981' : '#ef4444'
                                    }}
                                >
                                    <i className={!showNewElagForm ? "ri-add-circle-line" : "ri-close-circle-line"}
                                        style={{ fontSize: '14px' }}></i>
                                </Button>
                                <UncontrolledTooltip placement="bottom" target="configActionBtn">
                                    {!showNewElagForm ? 'Add Config' : 'Cancel '}
                                </UncontrolledTooltip>

                            </>
                        )
                    )}


                    {/* Stats view button */}
                    {activeTab === 'stats' && (
                        isAdmin && (
                            <>
                                <Button
                                id="clearStatsBtn"
                                onClick={handleClearSelected}
                                disabled={clearingSelected}
                                style={{
                                    width: '28px',
                                    height: '28px',
                                    padding: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '4px',
                                    background: '#fff7e6',
                                    border: '1px solid #f59e0b',
                                    color: '#f59e0b',
                                    opacity: clearingSelected ? 0.6 : 1
                                }}
                            >
                                {clearingSelected ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-eraser-line"  style={{ fontSize: '14px' }} />
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                                Clear Stats
                            </UncontrolledTooltip>
                        </>
                        )
                    )}
                </div>


                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <ElagConf
                            ref={elagConfigRef}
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
