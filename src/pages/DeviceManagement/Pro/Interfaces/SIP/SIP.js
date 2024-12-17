import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {  Spinner, Input, Button, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_SIP_CONFIG_DATA, UPDATE_SIP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import {  toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const SIP = () => {
    const { isAdmin } = useDeviceManagement();
    const deviceId = useParams().id;
    const [sipConfig, setSipConfig] = useState({
        "Sip Decode Switch": 0,
        "Sip Unidirectional Assoc Switch": 0
    });
    const [originalConfig, setOriginalConfig] = useState({});
    const [editingKeys, setEditingKeys] = useState(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [inputError, setInputError] = useState({});
    const [hasChanges, setHasChanges] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        fetchSipConfig();
    }, []);

    const fetchSipConfig = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_SIP_CONFIG_DATA, {
                deviceId: deviceId
            });
            setSipConfig(response);
            setOriginalConfig(response);
            setIsLoading(false);
            setHasChanges(false);
        } catch (error) {
            console.error('Error fetching SIP config:', error);
            setIsLoading(false);
        }
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchSipConfig();
        } catch (error) {
            console.error('Error refreshing SIP config:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

    const handleInputChange = (key, value) => {
        setSipConfig(prevConfig => ({
            ...prevConfig,
            [key]: value ? 1 : 0
        }));
        setHasChanges(true);
    };


    const handleSaveAll = async () => {
        setIsSaving(true);
        try {
            const response = await axios.post(UPDATE_SIP_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                "Sip Decode Switch": sipConfig["Sip Decode Switch"],
                "Sip Unidirectional Assoc Switch": sipConfig["Sip Unidirectional Assoc Switch"],
            });

            if (response?.statusCode === 200) {
                setEditingKeys(new Set());
                toast.success("All changes saved successfully", { toastId: 'save-all-success', pauseOnFocusLoss: false });
                await fetchSipConfig();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || "Failed to save changes";
                toast.error(errorMessage, { toastId: 'save-all-error', pauseOnFocusLoss: false });
                await fetchSipConfig();
            }
        } catch (error) {
            console.error('Error saving SIP config:', error);
            toast.error("Failed to save all changes", { toastId: 'save-all-error', pauseOnFocusLoss: false });
            await fetchSipConfig();
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="p-2">
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '4px',
                padding: '4px 8px',
                background: '#fff',
                borderRadius: '6px',
                height: '40px',
                marginBottom: '16px'
            }}>
                <Button
                    id="refreshBtn"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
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
                    {isRefreshing ? (
                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                        <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="refreshBtn">
                    Refresh Configuration
                </UncontrolledTooltip>

                {isAdmin && (
                    <>
                        <Button
                        id="saveAllBtn"
                        onClick={handleSaveAll}
                        disabled={isSaving || Object.keys(inputError).some(key => !!inputError[key])}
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
                    <UncontrolledTooltip placement="bottom" target="saveAllBtn">
                        Save Changes
                    </UncontrolledTooltip>
                    </>
                )}
            </div>

            <div className="row g-3 mb-4" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
               
            }}>
                {["Sip Decode Switch", "Sip Unidirectional Assoc Switch"].map((key, index) => (
                    <div key={key} className="col-md-6" style={{
                        maxWidth: '500px'
                    }}>
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            height: '100%',
                            borderLeft: index === 1 ? '1px solid #dee2e6' : 'none',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                {key}
                            </span>
                            {isLoading ? (
                                <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                            ) : (
                                <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={sipConfig[key] === 1}
                                        onChange={(e) => handleInputChange(key, e.target.checked)}
                                        disabled={isLoading || isSaving}
                                        style={{
                                            width: '40px',
                                            height: '20px',
                                            cursor: isLoading ? 'not-allowed' : 'pointer',
                                            marginBottom: 0,
                                            marginTop: 0
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SIP;