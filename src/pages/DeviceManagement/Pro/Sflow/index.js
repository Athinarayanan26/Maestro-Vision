import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import Sflowconfig from './Sflowconfig';
import Sflowstats from './Sflowstats';

const Statistics = () => {
    const [activeTab, setActiveTab] = useState('config');
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingConfig, setRefreshingConfig] = useState(false);
    const [saving, setSaving] = useState(false);
    const [clearing, setClearing] = useState(false);
    const sflowConfigRef = useRef();
    const sflowStatsRef = useRef();

    const handleRefreshConfig = async () => {
        if (sflowConfigRef.current) {
            setRefreshingConfig(true);
            try {
                await sflowConfigRef.current.handleRefresh();
                // toast.success("Configuration refreshed successfully", {
                //     toastId: "refresh-config-success",
                //     pauseOnFocusLoss: false,
                //     autoClose: 3000
                // });
            } catch (error) {
                console.error("Error refreshing Sflow config:", error);
                toast.error("Failed to refresh Sflow config", { 
                    toastId: "refresh-config-error-toast", 
                    pauseOnFocusLoss: false 
                });
            } finally {
                setRefreshingConfig(false);
            }
        }
    };

    const handleRefresh = async () => {
        if (sflowStatsRef.current) {
            setRefreshing(true);
            try {
                await sflowStatsRef.current.handleRefresh();
                // toast.success("Statistics refreshed successfully", {
                //     toastId: "refresh-stats-success",
                //     pauseOnFocusLoss: false,
                //     autoClose: 3000
                // });
            } catch (error) {
                console.error("Error refreshing Sflow stats:", error);
                toast.error("Failed to refresh Sflow stats", { 
                    toastId: "refresh-error-toast", 
                    pauseOnFocusLoss: false 
                });
            } finally {
                setRefreshing(false);
            }
        }
    };

    const handleSave = async () => {
        if (sflowConfigRef.current) {
            setSaving(true);
            try {
                const response = await sflowConfigRef.current.handleSubmit();
                if (response?.statusCode === 200) {
                    toast.success("Configuration updated successfully", {
                        toastId: "save-success",
                        pauseOnFocusLoss: false,
                        autoClose: 3000
                    });
                } else {
                    toast.error(response?.message || "Failed to update configuration", {
                        toastId: "save-error",
                        pauseOnFocusLoss: false,
                        autoClose: 3000
                    });
                }
            } catch (error) {
                console.error("Error saving config:", error);
                toast.error("Failed to save configuration", {
                    toastId: "save-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setSaving(false);
            }
        }
    };

    const handleClearStats = async () => {
        if (sflowStatsRef.current) {
            setClearing(true);
            try {
                const response = await sflowStatsRef.current.handleClearStats();
                if (response?.statusCode === 200) {
                    toast.success("Stats cleared successfully", {
                        toastId: "clear-success",
                        pauseOnFocusLoss: false,
                        autoClose: 3000
                    });
                } else {
                    toast.error(response?.message || "Failed to clear stats", {
                        toastId: "clear-error",
                        pauseOnFocusLoss: false,
                        autoClose: 3000
                    });
                }
            } catch (error) {
                console.error("Error clearing stats:", error);
                toast.error("Failed to clear stats", {
                    toastId: "clear-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setClearing(false);
            }
        }
    };

    return (
        <React.Fragment>
            <Col style={{marginTop:"10px"}} xl={12}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent:'flex-end',
                    gap: '4px',
                    padding: '4px 8px',
                    background: '#fff',
                    right:'0',
                    borderRadius: '6px',
                    height: '40px'
                }}>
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

                    {/* Divider */}
                    <div style={{
                        width: '1px',
                        height: '20px',
                        background: '#e0e0e0',
                        margin: '0 4px'
                    }}></div>

                    {/* Refresh Button */}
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

                    {/* Config Save Button */}
                    {activeTab === 'config' && (
                        <>
                            <Button
                                id="saveButton"
                                onClick={handleSave}
                                disabled={saving}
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
                                {saving ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="saveButton">
                                Save Config
                            </UncontrolledTooltip>
                        </>
                    )}

                    {/* Stats Clear Button */}
                    {activeTab === 'stats' && (
                        <>
                            <Button
                                id="clearButton"
                                onClick={handleClearStats}
                                disabled={clearing}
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
                                {clearing ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="clearButton">
                                Clear  Stats
                            </UncontrolledTooltip>
                        </>
                    )}
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <Sflowconfig
                            ref={sflowConfigRef}
                        />
                    )}
                    {activeTab === 'stats' && (
                        <Sflowstats
                            ref={sflowStatsRef}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default Statistics;