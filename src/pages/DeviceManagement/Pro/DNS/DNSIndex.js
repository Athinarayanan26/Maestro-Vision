import React, { useState, useRef } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { interfaceIndexStyles, getInterfaceTabStyle, iconStyles, buttonStyles } from '../CommonStyle';
import DNSSync from './DNSSync';
import DNSConfig from './DNSConfig';
import DNSConfigDomain from './DNSConfigDomain';
import { toast } from 'react-toastify';

const DNSIndex = () => {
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
        } else if (activeTab === 'domain' && dnsDomainRef.current) {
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
            } else if (activeTab === 'domain' && dnsDomainRef.current) {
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
                        <span>DNS Sync</span>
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
                        <span>DNS Config</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="configTab">
                        DNS Config
                    </UncontrolledTooltip>

                    {/* Domain Button */}
                    <Button
                        id="domainTab"
                        onClick={() => setActiveTab('domain')}
                        style={getInterfaceTabStyle(activeTab === 'domain')}
                    >
                        <i className="ri-global-line" style={iconStyles.base}></i>
                        <span>DNS Domain</span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="domainTab">
                        DNS Config Domain
                    </UncontrolledTooltip>

                    <div style={interfaceIndexStyles.divider}></div>

                    {/* Save Button - Show for all tabs */}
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
                    {activeTab === 'config' && <DNSConfig ref={dnsConfigRef} />}
                    {activeTab === 'domain' && <DNSConfigDomain ref={dnsDomainRef} />}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default DNSIndex;
