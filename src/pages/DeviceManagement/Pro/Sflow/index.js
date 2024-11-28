import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import Sflowconfig from './Sflowconfig';
import Sflowstats from './Sflowstats';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const Statistics = () => {
    
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('stats');
    const [clearing, setClearing] = useState(false);
    const [saving, setSaving] = useState(false);
    const sflowConfigRef = useRef();
    const sflowStatsRef = useRef();

    const handleRefresh = async () => {
        if (activeTab === 'stats' && sflowStatsRef.current) {
            try {
                await sflowStatsRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing Sflow stats:", error);
            }
        } else if (activeTab === 'config' && sflowConfigRef.current) {
            try {
                await sflowConfigRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing Sflow config:", error);
            }
        }
    };

    const handleSave = async () => {
        if (sflowConfigRef.current) {
            setSaving(true);
            try {
             await sflowConfigRef.current.handleSubmit();
               
            } catch (error) {
                console.error("Error saving config:", error);
              
            } finally {
                setSaving(false);
            }
        }
    };

    const handleClearStats = async () => {
        if (sflowStatsRef.current) {
            setClearing(true);
            try {
                await sflowStatsRef.current.handleClearSelectedStats();
            } catch (error) {
                console.error("Error clearing stats:", error);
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
                        disabled={activeTab === 'stats' ? 
                            sflowStatsRef.current?.isLoading : 
                            sflowConfigRef.current?.isLoading}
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
                        {(activeTab === 'stats' ? 
                            sflowStatsRef.current?.isLoading : 
                            sflowConfigRef.current?.isLoading) ? (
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
                                            background: '#e6ffe6',
                                            border: '1px solid #28a745',
                                            color: '#28a745'
                                        }}
                                    >
                                        {saving ? (
                                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                        ) : (
                                            <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                        )}
                                    </Button>
                                    <UncontrolledTooltip placement="bottom" target="saveButton">
                                        Save Configuration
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
                                            <i className="ri-eraser-line" style={{ fontSize: '14px' }}></i>
                                        )}
                                    </Button>
                                    <UncontrolledTooltip placement="bottom" target="clearButton">
                                        Clear Stats
                                    </UncontrolledTooltip>
                                </>
                            )}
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