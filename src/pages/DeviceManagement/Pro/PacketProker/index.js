import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import ACLConfiguration from "./ACLConfiguration";
import ACLStats from "./ACLStats";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const PacketBroker = () => {
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('config');
    const configRef = useRef();
    const statsRef = useRef();
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [isReloading, setIsReloading] = useState(false);
    const [hasConfigChanges, setHasConfigChanges] = useState(false);
    const [hasStatsSelected, setHasStatsSelected] = useState(false);

    const handleReload = async () => {
        setIsReloading(true);
        try {
            if (activeTab === 'config' && configRef.current) {
                await configRef.current.fetchData();
            } else if (activeTab === 'stats' && statsRef.current) {
                await statsRef.current.fetchData();
            }
        } catch (error) {
            console.error("Error reloading data:", error);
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
                        ACL Configuration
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
                        ACL Statistics
                    </UncontrolledTooltip>

                    {/* Divider */}
                    <div style={{
                        width: '1px',
                        height: '20px',
                        background: '#e0e0e0',
                        margin: '0 4px'
                    }}></div>

                    {/* Reload Button */}
                    {/* <Button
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
                    </UncontrolledTooltip> */}
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <ACLConfiguration
                            ref={configRef}
                            onConfigChange={(hasChanges) => setHasConfigChanges(hasChanges)}
                            isReloading={isReloading}
                        />
                    )}
                    {activeTab === 'stats' && (
                        <ACLStats
                            ref={statsRef}
                            onSelectionChange={(hasSelected) => setHasStatsSelected(hasSelected)}
                            isReloading={isReloading}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default PacketBroker;
