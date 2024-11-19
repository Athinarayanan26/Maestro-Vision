import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import InterfaceConfigSonic from '../Routing/Interface/interfaceConfig';
import TrafficStats from './TrafficStats';

const InterfaceIndex = ({ deviceId }) => {
    const [activeTab, setActiveTab] = useState('config');
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingConfig, setRefreshingConfig] = useState(false);
    const interfaceConfigRef = useRef();
    const trafficStatsRef = useRef();

    const handleClearStats = async () => {
        if (trafficStatsRef.current) {
          try {
            await trafficStatsRef.current.handleClearStats();
            toast.success("Traffic stats cleared successfully");
          } catch (error) {
            console.error("Error clearing traffic stats:", error);
            toast.error("Failed to clear traffic stats", {
              toastId: "clear-stats-error-toast",
              pauseOnFocusLoss: false
            });
          }
        }
      };
    

    const handleRefreshConfig = async () => {
        if (interfaceConfigRef.current) {
            setRefreshingConfig(true);
            try {
                await interfaceConfigRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing interface config:", error);
                toast.error("Failed to refresh interface config", {
                    toastId: "refresh-config-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setRefreshingConfig(false);
            }
        }
    };

    const handleRefresh = async () => {
        if (trafficStatsRef.current) {
            setRefreshing(true);
            try {
                await trafficStatsRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing traffic stats:", error);
                toast.error("Failed to refresh traffic stats", {
                    toastId: "refresh-error-toast",
                    pauseOnFocusLoss: false
                });
            } finally {
                setRefreshing(false);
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

                    {activeTab === 'stats' && (
            <>
              <Button
                id="clearStatsButton"
                onClick={handleClearStats}
                style={{
                  height: '28px',
                  width: '28px',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  borderRadius: '4px',
                  background: '#ffe6e6',
                  border: '1px solid #dc3545',
                  color: '#dc3545',
                  
                }}
              >
                <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
              </Button>
              <UncontrolledTooltip placement="bottom" target="clearStatsButton">
                Clear Traffic Stats
              </UncontrolledTooltip>
            </>
          )}

                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <InterfaceConfigSonic
                            ref={interfaceConfigRef}
                            deviceId={deviceId}
                        />
                    )}
                    {activeTab === 'stats' && (
                        <TrafficStats
                            ref={trafficStatsRef}
                            deviceId={deviceId}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default InterfaceIndex;