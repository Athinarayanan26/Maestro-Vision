import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import SftmConfig from './SftmConfig';
import SftmCommon from './SftmCommon';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const SftmIndex = () => {
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('common');
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingConfig, setRefreshingConfig] = useState(false);
    const sftmConfigRef = useRef();
    const sftmCommonRef = useRef();

    const handleRefreshConfig = async () => {
        if (sftmConfigRef.current) {
            setRefreshingConfig(true);
            try {
                await sftmConfigRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing SF TM config:", error);
            } finally {
                setRefreshingConfig(false);
            }
        }
    };

    const handleRefresh = async () => {
        if (sftmCommonRef.current) {
            setRefreshing(true);
            try {
                await sftmCommonRef.current.handleRefresh();
            } catch (error) {
                console.error("Error refreshing SF TM common:", error);
            } finally {
                setRefreshing(false);
            }
        }
    };

    const showToast = (response) => {
        if (response?.statusCode === 200) {
            toast.success("Operation successful", { toastId: "success-toast", pauseOnFocusLoss: false });
        } else {
            const errorMessage = response?.message || "Operation failed";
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
                    {/* Common Button */}
                    <Button
                        id="commonTab"
                        onClick={() => setActiveTab('common')}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: activeTab === 'common' ? '#f0f7ff' : 'transparent',
                            border: `1px solid ${activeTab === 'common' ? '#0d6efd' : '#e0e0e0'}`,
                            color: activeTab === 'common' ? '#0d6efd' : '#666',
                            fontSize: '13px',
                            fontWeight: activeTab === 'common' ? '500' : '400'
                        }}
                    >
                        <i className="ri-settings-line" style={{ fontSize: '14px' }}></i>
                        <span>Common</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="commonTab">
                        Common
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
                    <div>
                        <Button
                            id="refreshButton"
                            onClick={activeTab === 'common' ? handleRefresh : handleRefreshConfig}
                            disabled={activeTab === 'common' ? refreshing : refreshingConfig}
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
                            {(activeTab === 'common' ? refreshing : refreshingConfig) ? (
                                <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                            ) : (
                                <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                            )}
                        </Button>
                        <UncontrolledTooltip placement="bottom" target="refreshButton">
                            Refresh {activeTab === 'common' ? 'Common' : 'Config'}
                        </UncontrolledTooltip>
                    </div>
                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <SftmConfig
                            ref={sftmConfigRef}
                            showToast={showToast}
                        />
                    )}
                    {activeTab === 'common' && (
                        <SftmCommon
                            ref={sftmCommonRef}
                            showToast={showToast}
                        />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default SftmIndex;
