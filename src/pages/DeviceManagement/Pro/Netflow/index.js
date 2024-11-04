import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import Netflowconfig from './Netflowconfig';
import Netflowstats from './Netflowstats';

const Netflow = () => {
    const [activeTab, setActiveTab] = useState('config');
    const configRef = useRef();
    const statsRef = useRef();
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [isReloading, setIsReloading] = useState(false);
    const [hasConfigChanges, setHasConfigChanges] = useState(false);
    const [hasStatsSelected, setHasStatsSelected] = useState(false);

    const handleSave = async () => {
        if (configRef.current) {
            setIsSaving(true);
            try {
                await configRef.current.handleSave();
                toast.success("Configuration saved successfully", {
                    toastId: "save-success-toast",
                    pauseOnFocusLoss: false
                });
            } catch (error) {
                console.error("Error saving configuration:", error);
                toast.error("Failed to save configuration", {
                    toastId: "save-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setIsSaving(false);
            }
        }
    };

    const handleClear = async () => {
        if (statsRef.current) {
            setIsClearing(true);
            try {
                await statsRef.current.handleClearStats();
                toast.success("Statistics cleared successfully", {
                    toastId: "clear-success-toast",
                    pauseOnFocusLoss: false
                });
            } catch (error) {
                console.error("Error clearing statistics:", error);
                toast.error("Failed to clear statistics", {
                    toastId: "clear-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setIsClearing(false);
            }
        }
    };

    const handleReload = async () => {
        setIsReloading(true);
        try {
            if (activeTab === 'config' && configRef.current) {
                await configRef.current.fetchData();
            } else if (activeTab === 'stats' && statsRef.current) {
                await statsRef.current.fetchData();
            }
            toast.success("Data reloaded successfully", {
                toastId: "reload-success-toast",
                pauseOnFocusLoss: false
            });
        } catch (error) {
            console.error("Error reloading data:", error);
            toast.error("Failed to reload data", {
                toastId: "reload-error-toast",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsReloading(false);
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
                        Configuration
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
                        Statistics
                    </UncontrolledTooltip>

                    {/* Divider */}
                    <div style={{
                        width: '1px',
                        height: '20px',
                        background: '#e0e0e0',
                        margin: '0 4px'
                    }}></div>

                    {/* Reload Button */}
                    <Button
                        id="reloadButton"
                        onClick={handleReload}
                        disabled={isReloading}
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
                        {isReloading ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="reloadButton">
                        Reload Data
                    </UncontrolledTooltip>

                    {/* Config Action Button */}
                    {activeTab === 'config' && (
                        <>
                            <Button
                                id="saveConfig"
                                onClick={handleSave}
                                disabled={isSaving || !hasConfigChanges}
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
                                    color: '#10b981',
                                    opacity: (isSaving || !hasConfigChanges) ? 0.6 : 1
                                }}
                            >
                                {isSaving ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="saveConfig">
                                Save Configuration
                            </UncontrolledTooltip>
                        </>
                    )}

                    {/* Stats Action Button */}
                    {activeTab === 'stats' && (
                        <>
                            <Button
                                id="clearStats"
                                onClick={handleClear}
                                disabled={isClearing || !hasStatsSelected}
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
                                    opacity: (isClearing || !hasStatsSelected) ? 0.6 : 1
                                }}
                            >
                                {isClearing ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="clearStats">
                                Clear Selected Statistics
                            </UncontrolledTooltip>
                        </>
                    )}
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <Netflowconfig
                            ref={configRef}
                            onConfigChange={(hasChanges) => setHasConfigChanges(hasChanges)}
                        />
                    )}
                    {activeTab === 'stats' && (
                        <Netflowstats
                            ref={statsRef}
                            onSelectionChange={(hasSelected) => setHasStatsSelected(hasSelected)}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default Netflow;