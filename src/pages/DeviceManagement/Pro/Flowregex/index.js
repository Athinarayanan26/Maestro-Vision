import React, { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { getFlowregexStatData } from "../../../../store/AdvancedPacketBroker/action";
import FlowregexConfig from "./FlowregexConfig";
import Flowregexstats from "./Flowregexstats";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

function Flowregex() {
    document.title="MV-NMS | Flow Regex"
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('stats');
    const [isSaving, setIsSaving] = useState(false);
    const [isReloading, setIsReloading] = useState(false);
    const configRef = useRef(null);
    const [clearStatsHandler, setClearStatsHandler] = useState(null);

    const handleRefresh = async () => {
        setIsReloading(true);
        try {
            if (activeTab === 'config') {
                await dispatch(getFlowregexConfigData(deviceIpAddress));
            } else if (activeTab === 'stats') {
                await dispatch(getFlowregexStatData(deviceIpAddress));
            }
        } catch (error) {
            console.error('Refresh failed:', error);
        } finally {
            setIsReloading(false);
        }
    };

    const handleSave = async () => {
        if (!configRef.current) return;
        
        setIsSaving(true);
        const success = await configRef.current.handleSave();
        setIsSaving(false);
    };

    const handleClearStats = (handler) => {
        setClearStatsHandler(handler);
    };

    const renderActionButton = () => {
        if (activeTab === 'config') {
            return (
                isAdmin && (
                <>
                    <Button
                        id="saveButton"
                        onClick={handleSave}
                        disabled={isSaving}
                        style={{
                            ...commonButtonStyle,
                            background: '#e6fff0',
                            border: '1px solid #10b981',
                            color: '#10b981',
                        }}
                    >
                        {isSaving ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="saveButton">
                        {isSaving ? 'Saving...' : 'Save Changes'}
                        </UncontrolledTooltip>
                    </>
                )
            );
        } else {
            return (
                isAdmin && (
                <>
                    <Button
                        id="clearStatsButton"
                        color="warning"
                        style={{
                            ...commonButtonStyle,
                            background: '#fff7e6',
                            border: '1px solid #f59e0b',
                            color: '#f59e0b',
                        }}
                        onClick={() => clearStatsHandler?.clearStats()}
                        disabled={!clearStatsHandler?.hasSelectedRows || clearStatsHandler?.isClearing}
                    >
                        {clearStatsHandler?.isClearing ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-eraser-line" />
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="clearStatsButton">
                        {clearStatsHandler?.isClearing ? 'Clearing...' : 'Clear Statistics'}
                    </UncontrolledTooltip>
                </>
                )
            );
        }
    };

    const commonButtonStyle = {
        height: '28px',
        padding: '0 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        borderRadius: '4px',
        fontSize: '13px',
    };
    const getActiveStyle = (isActive) => ({
        ...commonButtonStyle,
        background: isActive ? '#f0f7ff' : 'transparent',
        border: `1px solid ${isActive ? '#0d6efd' : '#e0e0e0'}`,
        color: isActive ? '#0d6efd' : '#666',
        fontWeight: isActive ? '500' : '400'
    });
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
                        style={getActiveStyle(activeTab === 'stats')}
                    >
                        <i className="ri-bar-chart-line" style={{ fontSize: '14px' }}></i>
                        <span>Stats</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="statsTab">
                        Statistics
                    </UncontrolledTooltip>
                    {/* Config Button */}
                    <Button
                        id="configTab"
                        onClick={() => setActiveTab('config')}
                        style={getActiveStyle(activeTab === 'config')}
                    >
                        <i className="ri-settings-3-line" style={{ fontSize: '14px' }}></i>
                        <span>Config</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="configTab">
                        Configuration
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
                        disabled={isReloading}
                        style={{
                            ...commonButtonStyle,
                            background: '#f0f7ff',
                            border: '1px solid #0d6efd',
                            color: '#0d6efd',
                        }}
                    >
                        {isReloading ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        {isReloading ? 'Refreshing...' : 'Refresh Data'}
                    </UncontrolledTooltip>
                    {/* Save Button */}
                    {renderActionButton()}
                </div>
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <FlowregexConfig 
                            ref={configRef}
                            isReloading={isReloading} 
                            setIsReloading={setIsReloading} 
                        />
                    )}
                    {activeTab === 'stats' && (
                        <Flowregexstats  
                            isReloading={isReloading} 
                            setIsReloading={setIsReloading}
                            handleClearStats={handleClearStats}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
}

export default Flowregex;