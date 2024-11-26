import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { interfaceIndexStyles, getInterfaceTabStyle, iconStyles, buttonStyles } from '../CommonStyle';
import DNSSync from './DNSSync';
import DNSConfig from './DNSConfig';
import DNSConfigDomain from './DNSConfigDomain';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const DNSIndex = () => {
    document.title = "DNS";
    const { isAdmin } = useDeviceManagement();
    const [activeTab, setActiveTab] = useState('sync');
    const [isSaving, setIsSaving] = useState(false);
    const dnsConfigRef = useRef(null);
    const dnsSyncRef = useRef(null);
    const dnsDomainRef = useRef(null);

    const handleRefresh = async () => {
        if (activeTab === 'sync' && dnsSyncRef.current) {
            await dnsSyncRef.current.handleRefresh();
        } else if (activeTab === 'config' && dnsConfigRef.current) {
            await dnsConfigRef.current.handleRefresh();
            await dnsDomainRef.current.handleRefresh();
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            let response;
            if (activeTab === 'sync' && dnsSyncRef.current) {
                response = await dnsSyncRef.current.handleSave();
            } else if (activeTab === 'config' && dnsConfigRef.current) {
                response = await dnsConfigRef.current.handleSave();
                response = await dnsDomainRef.current.handleSave();
            }
        } catch (error) {
            console.error("Error saving DNS data:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <React.Fragment>
            <Col style={interfaceIndexStyles.container} xl={12}>
                <div style={interfaceIndexStyles.toolbar}>
                    {/* Sync Button */}
                    <Button
                        id="syncTab"
                        onClick={() => setActiveTab('sync')}
                        style={getInterfaceTabStyle(activeTab === 'sync')}
                    >
                        <i className="ri-refresh-line" style={iconStyles.base}></i>
                        <span>Sync</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="syncTab">
                        DNS Sync
                    </UncontrolledTooltip>

                    {/* Config Button */}
                    <Button
                        id="configTab"
                        onClick={() => setActiveTab('config')}
                        style={getInterfaceTabStyle(activeTab === 'config')}
                    >
                        <i className="ri-settings-3-line" style={iconStyles.base}></i>
                        <span>Config</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="configTab">
                        DNS Config
                    </UncontrolledTooltip>

                    {isAdmin && (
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

                    {/* Refresh Button */}
                    <Button 
                        id="refreshButton"
                        onClick={handleRefresh}
                        disabled={isSaving}
                        style={interfaceIndexStyles.refreshButton}
                    >
                        <i className="ri-refresh-line" style={iconStyles.base}></i>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        Refresh
                    </UncontrolledTooltip>
                </div>

                {/* Content Components */}
                <div style={interfaceIndexStyles.contentContainer}>
                    {activeTab === 'sync' && <DNSSync ref={dnsSyncRef} />}
                    {activeTab === 'config' && (
                      <div className="row">
                        <div className="col-md-6">
                          <DNSConfig ref={dnsConfigRef} />
                        </div>
                        <div className="col-md-6">
                          <DNSConfigDomain ref={dnsDomainRef} />
                        </div>
                      </div>
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default DNSIndex;
