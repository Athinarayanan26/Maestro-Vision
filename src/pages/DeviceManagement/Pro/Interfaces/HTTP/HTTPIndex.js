import React, { useState, useRef } from 'react';
import { Col, Button, Spinner, UncontrolledTooltip } from 'reactstrap';
import HTTPConfig from './HTTPConfig';
import HTTPStats from './HTTPStats';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const HTTPIndex = ({ isActive }) => {
    document.title = "MV NMS | HTTP";
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('stats');
    const [isSaving, setIsSaving] = useState(false);
    const [isClearingStats, setIsClearingStats] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const configRef = useRef(null);
    const statsRef = useRef(null);

    const handleRefresh = async () => {
        setRefreshing(true);
        try {
            if (activeTab === 'config' && configRef.current) {
                await configRef.current.fetchHttpConfig();
            } else if (activeTab === 'stats' && statsRef.current) {
                await statsRef.current.fetchHttpStats(true);
            }
        } catch (error) {
            console.error(`Error refreshing HTTP ${activeTab}:`, error);
        } finally {
            setRefreshing(false);
        }
    };

    const handleSave = async () => {
        if (configRef.current) {
            setIsSaving(true);
            await configRef.current.handleSave();
            setIsSaving(false);
        }
    };

    const handleClearStats = async () => {
        if (statsRef.current) {
            setIsClearingStats(true);
            await statsRef.current.clearSelectedStats();
            setIsClearingStats(false);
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

                    {/* Refresh Button */}
                    <Button
                        id="refreshButton"
                        onClick={handleRefresh}
                        disabled={refreshing}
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
                        {refreshing ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        Refresh {activeTab === 'stats' ? 'Stats' : 'Config'}
                    </UncontrolledTooltip>

                    {/* Save Button - Config View */}
                    {activeTab === 'config' && isAdmin && (
                        <>
                            <Button
                                id="saveButton"
                                onClick={handleSave}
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
                            <UncontrolledTooltip placement="bottom" target="saveButton">
                                Save Changes
                            </UncontrolledTooltip>
                        </>
                    )}

                    {/* Clear Stats Button - Stats View */}
                    {activeTab === 'stats' && isAdmin && (
                        <>
                            <Button
                                id="clearStatsBtn"
                                onClick={handleClearStats}
                                disabled={isClearingStats}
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
                                {isClearingStats ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                                Clear Stats
                            </UncontrolledTooltip>
                        </>
                    )}
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && <HTTPConfig ref={configRef} />}
                    {activeTab === 'stats' && <HTTPStats ref={statsRef} isActive={isActive} />}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default HTTPIndex;
