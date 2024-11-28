import React, { useState, useRef } from 'react';
import { Col, Button, Spinner, UncontrolledTooltip } from 'reactstrap';
import TCPReassConf from './TCPReassConfig';
import TCPReassStats from './TCPReassStats';
import { toast } from 'react-toastify';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';
const TCPReassIndex = () => {
    document.title = "MV-NMS | TCP Reassembly";
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('stats');
    const [searchTerm, setSearchTerm] = useState('');
    const [showNewTCPReassForm, setShowNewTCPReassForm] = useState(false);
    const [counterCleared, setCounterCleared] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [selectedRowsCount, setSelectedRowsCount] = useState(0);
    const [refreshing, setRefreshing] = useState(false);
    const tcpReassStatsRef = useRef();
    const tcpReassConfigRef = useRef();
    const [refreshingConfig, setRefreshingConfig] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Add new handlers
    const handleRefreshConfig = async () => {
        if (tcpReassConfigRef.current) {
            setRefreshingConfig(true);
            try {
                await tcpReassConfigRef.current.fetchTcpReassConfig();
            } catch (error) {
                console.error("Error refreshing TCP Reassembly config:", error);
                toast.error("Failed to refresh config", {
                    toastId: "refresh-config-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setRefreshingConfig(false);
            }
        }

    };

    const handleRefreshStats = async () => {
        if (tcpReassStatsRef.current) {
            setRefreshing(true);
            try {
                await tcpReassStatsRef.current.fetchTcpReassStats();
            } catch (error) {
                console.error("Error refreshing TCP Reassembly stats:", error);
                toast.error("Failed to refresh stats", {
                    toastId: "refresh-stats-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setRefreshing(false);
            }
        }
    };

    const handleClearCounter = async () => {
        setIsClearing(true);
        await tcpReassStatsRef.current.clearCounter();
        setIsClearing(false);
    };

    const handleRefresh = () => {
        if (tcpReassStatsRef.current) {
            tcpReassStatsRef.current.fetchTcpReassStats();
        }
    };

    const handleSaveConfig = async () => {
        if (tcpReassConfigRef.current) {
            setIsSaving(true);
            try {
                await tcpReassConfigRef.current.handleSubmitAll();
            } catch (error) {
                console.error("Error saving TCP Reassembly config:", error);
                toast.error("Failed to save config", {
                    toastId: "save-config-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setIsSaving(false);
            }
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
                    <UncontrolledTooltip placement="bottom" target="configTab">
                        Config
                    </UncontrolledTooltip>

                    {/* Divider */}
                    <div style={{
                        width: '1px',
                        height: '20px',
                        background: '#e0e0e0',
                        margin: '0 4px'
                    }}></div>

                    <Button
                        id="refreshButton"
                        onClick={activeTab === 'stats' ? handleRefreshStats : handleRefreshConfig}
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

                    {isAdmin && (
                        <>
                            {activeTab === 'config' && (
                                <>
                                    <Button
                                        id="saveConfigBtn"
                                        onClick={handleSaveConfig}
                                        disabled={isSaving}
                                        style={{
                                            width: '28px',
                                            height: '28px',
                                            padding: 0,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '4px',
                                            background: '#e6fff0',
                                            border: '1px solid #10b981',
                                            color: '#10b981'
                                        }}
                                    >
                                        {isSaving ? (
                                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                        ) : (
                                            <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                        )}
                                    </Button>
                                    <UncontrolledTooltip placement="bottom" target="saveConfigBtn">
                                        Save Changes
                                    </UncontrolledTooltip>
                                </>
                            )}
                        </>
                    )}

                    {isAdmin && (
                        <>
                            {/* Clear Counter Button - Only show for Stats tab */}
                            {activeTab === 'stats' && (
                                <>
                                    <Button
                                        id="clearStatsBtn"
                                        onClick={handleClearCounter}
                                        disabled={isClearing}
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
                                            color: '#f59e0b'
                                        }}
                                    >
                                        {isClearing ? (
                                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                        ) : (
                                            <i className="ri-eraser-line" style={{ fontSize: '14px' }}></i>
                                        )}
                                    </Button>
                                    <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                                        Clear Counter
                                    </UncontrolledTooltip>
                                </>
                            )}
                        </>
                    )}
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <TCPReassConf
                            ref={tcpReassConfigRef}
                            searchTerm={searchTerm}
                            showNewTCPReassForm={showNewTCPReassForm}
                            setShowNewTCPReassForm={setShowNewTCPReassForm}
                        />
                    )}
                    {activeTab === 'stats' && (
                        <TCPReassStats
                            ref={tcpReassStatsRef}
                            searchTerm={searchTerm}
                            counterCleared={counterCleared}
                            setCounterCleared={setCounterCleared}
                            setIsClearing={setIsClearing}
                            setSelectedRowsCount={setSelectedRowsCount}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default TCPReassIndex;
