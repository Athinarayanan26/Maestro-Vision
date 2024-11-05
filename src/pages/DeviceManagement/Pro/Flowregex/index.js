import React, { useState } from 'react';
import { Col, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import FlowregexConfig from './FlowregexConfig';
import FlowregexStats from './Flowregexstats';
import { UPDATE_FLOWREGEX_CONFIG_DATA } from "../../../../helpers/url_helper";
import { getFlowregexStatData } from "../../../../store/AdvancedPacketBroker/action";
import { getFlowregexConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";


const Flowregex = () => {
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [activeTab, setActiveTab] = useState('config');
    const [isReloading, setIsReloading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [configSaveData, setConfigSaveData] = useState({});
    const [statsSaveData, setStatsSaveData] = useState({});

    

    const handleSave = async () => {
        setIsSaving(true);
        try { 
            const payload = {
                deviceId: activeTab === 'config' ? configSaveData.deviceId : statsSaveData.deviceId,
                isUpdate: true,
                ...(activeTab === 'config' ? configSaveData.fields : statsSaveData.fields)
            };

            const response = await fetch(UPDATE_FLOWREGEX_CONFIG_DATA, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload) 
            });

            const data = await response.json();

            if (data.statusCode === 200) {
                toast.success("Successfully updated selected fields", {
                    toastId: "update-flowregex-success",
                    pauseOnFocusLoss: false
                });
            } else {
                toast.error(data.message, {
                    toastId: "update-flowregex-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Something went wrong", {
                toastId: "update-flowregex-error",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    const handleRefresh = async () => {
        setIsReloading(true);
        try {
            // Trigger the appropriate Redux action based on active tab
            if (activeTab === 'config') {
                await dispatch(getFlowregexConfigData(deviceIpAddress));
            } else {
                await dispatch(getFlowregexStatData(deviceIpAddress));
            }
            
          
        } catch (error) {
          console.log(error);
          
        } finally {
            setIsReloading(false);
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
                            <>
                                <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                                {/* <span>Refresh</span> */}
                            </>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        Refresh Data
                    </UncontrolledTooltip>

                    {/* Save Button */}
                    <Button
                        id="saveButton"
                        onClick={handleSave}
                        disabled={isSaving || (activeTab === 'config' ? 
                            !configSaveData?.fields || Object.keys(configSaveData.fields).length === 0 : 
                            !statsSaveData?.fields || Object.keys(statsSaveData.fields).length === 0)}
                        style={{
                            ...commonButtonStyle,
                            background: '#e6fff0',
                            border: '1px solid #10b981',
                            color: '#10b981',
                            opacity: (isSaving || (activeTab === 'config' ? 
                                !configSaveData?.fields || Object.keys(configSaveData.fields).length === 0 : 
                                !statsSaveData?.fields || Object.keys(statsSaveData.fields).length === 0)) ? 0.6 : 1
                        }}
                    >
                        {isSaving ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <>
                                <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                {/* <span>Save</span> */}
                            </>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="saveButton">
                        Save Changes
                    </UncontrolledTooltip>
                </div>

                <div style={{ marginTop: '12px' }}>
                    {activeTab === 'config' && (
                        <FlowregexConfig onSaveData={setConfigSaveData} />
                    )}
                    {activeTab === 'stats' && (
                        <FlowregexStats onSaveData={setStatsSaveData} />
                    )}
                </div>
            </Col>
        </React.Fragment>
    );
};

export default Flowregex;