import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner, TabContent, TabPane } from 'reactstrap';
import TCPIP_Config from './TCPIP_Config';
import TCPIP_Global from './TCPIP_Global';
import TCPIP_Common from './TCPIP_Common';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const TCPIPIndex = () => {
    document.title = "MV-NMS | TCP/IP Stack";
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('config');
    const [refreshing, setRefreshing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const tcpipConfigRef = useRef(null);
    const tcpipGlobalRef = useRef(null);
    const tcpipCommonRef = useRef(null);

    const handleRefresh = async () => {
        try {
            if (activeTab === 'config' && tcpipConfigRef.current) {
                await tcpipConfigRef.current.fetchData();
            } else if (activeTab === 'globalCommon') {
                if (tcpipGlobalRef.current) await tcpipGlobalRef.current.fetchData();
                if (tcpipCommonRef.current) await tcpipCommonRef.current.fetchData();
            }
        } catch (error) {
            console.error('Error refreshing:', error);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            if (activeTab === 'config' && tcpipConfigRef.current) {
                await tcpipConfigRef.current.handleSaveAll();
            } else if (activeTab === 'globalCommon' && tcpipGlobalRef.current) {
                await tcpipGlobalRef.current.handleSave();
            }
        } catch (error) {
            console.error('Error saving:', error);
        } finally {
            setIsSaving(false);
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

                    {/* Global & Common Button */}
                    <Button
                        id="globalCommonTab"
                        onClick={() => setActiveTab('globalCommon')}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: activeTab === 'globalCommon' ? '#f0f7ff' : 'transparent',
                            border: `1px solid ${activeTab === 'globalCommon' ? '#0d6efd' : '#e0e0e0'}`,
                            color: activeTab === 'globalCommon' ? '#0d6efd' : '#666',
                            fontSize: '13px',
                            fontWeight: activeTab === 'globalCommon' ? '500' : '400'
                        }}
                    >
                        <i className="ri-global-line" style={{ fontSize: '14px' }}></i>
                        <span>Global & Common</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="globalCommonTab">
                        Global & Common Settings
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
                        Refresh {activeTab === 'config' ? 'Config' : 'Global & Common'}
                    </UncontrolledTooltip>

                    {isAdmin && (
                        <>
                            {/* Save Button */}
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

                </div>

                {/* Content Components */}
                <div style={{ marginTop: '12px' }}>
                    <TabContent activeTab={activeTab}>
                        <TabPane tabId="globalCommon">
                            <TCPIP_Global ref={tcpipGlobalRef} />
                            <TCPIP_Common ref={tcpipCommonRef} />
                        </TabPane>
                        <TabPane tabId="config">
                            <TCPIP_Config ref={tcpipConfigRef} />
                        </TabPane>
                    </TabContent>
                </div>
            </Col>
        </React.Fragment>
    );
};

export default TCPIPIndex;