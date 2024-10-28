import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FloatingLabel } from 'react-bootstrap';
import { Table, Form, Placeholder, Spinner, Input, Button, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_SIP_CONFIG_DATA, UPDATE_SIP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SIP = () => {
    const deviceId = useParams().id;
    const [sipConfig, setSipConfig] = useState({});
    const [originalConfig, setOriginalConfig] = useState({});
    const [editingKeys, setEditingKeys] = useState(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [inputError, setInputError] = useState({});
    const [hasChanges, setHasChanges] = useState(false);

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

    const handleInputChange = (key, value) => {
        const parsedValue = parseFloat(value);
        if (typeof sipConfig[key] === 'number' && (parsedValue < 0 || parsedValue > 1)) {
            setInputError(prevError => ({
                ...prevError,
                [key]: 'Value must be between 0 - 1'
            }));
        } else {
            setInputError(prevError => ({
                ...prevError,
                [key]: ''
            }));
        }
        setSipConfig(prevConfig => ({
            ...prevConfig,
            [key]: typeof sipConfig[key] === 'number' ? parsedValue : value
        }));
        setHasChanges(true);
    };

    const handleEdit = (key) => {
        setEditingKeys(prev => new Set([...prev, key]));
    };

    const handleSave = async (key) => {
        if (inputError[key]) return;
        setIsSaving(true);
        try {
            const updatedData = { ...sipConfig };
            const oldValue = updatedData[key];
            updatedData[key] = sipConfig[key];

            const response = await axios.post(UPDATE_SIP_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                "Sip Decode Switch": updatedData["Sip Decode Switch"],
                "Sip Unidirectional Assoc Switch": updatedData["Sip Unidirectional Assoc Switch"],
            });

            if (response?.statusCode === 200) {
                setEditingKeys(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(key);
                    return newSet;
                });
                toast.success(`${key} modified from ${oldValue} to ${sipConfig[key]} - Success`, { toastId: 'save-success', pauseOnFocusLoss: false });
                await fetchSipConfig();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || "Failed to save changes";
                toast.error(errorMessage, { toastId: 'save-error', pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error saving SIP config:', error);
            toast.error(`Error saving configuration for ${key} - Failed`, { toastId: 'save-error', pauseOnFocusLoss: false });
        } finally {
            setIsSaving(false);
        }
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
            }
        } catch (error) {
            console.error('Error saving SIP config:', error);
            toast.error("Failed to save all changes", { toastId: 'save-all-error', pauseOnFocusLoss: false });
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = (key) => {
        setSipConfig(prevConfig => ({
            ...prevConfig,
            [key]: originalConfig[key]
        }));
        setEditingKeys(prev => {
            const newSet = new Set(prev);
            newSet.delete(key);
            return newSet;
        });
        setInputError(prev => ({
            ...prev,
            [key]: ''
        }));
    };

    const handleCancelAll = () => {
        setSipConfig(originalConfig);
        setEditingKeys(new Set());
        setInputError({});
        setHasChanges(false);
    };

    if (isLoading) {
        return (
            <div className='d-flex flex-column'>
                <Placeholder animation="glow">
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                </Placeholder>
                <Placeholder animation="glow">
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                </Placeholder>
                <Placeholder animation="glow">
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                    <Placeholder style={{ width: '33%' }} />&nbsp;
                </Placeholder>
            </div>
        );
    }

    if (Object.keys(sipConfig).length === 0) {
        return (
            <div className="text-center p-4">
                <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
                <p className="text-muted">No data available</p>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="row g-3 mb-4">
                {Object.entries(sipConfig).map(([key, value]) => (
                    <div key={key} className="col-md-6">
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            height: '100%'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                {key}
                            </span>
                            <div className="d-flex align-items-center gap-2">
                                <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={value === 1}
                                        onChange={(e) => handleInputChange(key, e.target.checked ? 1 : 0)}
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
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {hasChanges && (
                <div className="d-flex justify-content-end gap-2 mt-4">
                    <Button
                        id="saveAllBtn"
                        onClick={handleSaveAll}
                        disabled={isSaving || Object.keys(inputError).some(key => !!inputError[key])}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: '#e6fff0',
                            border: '1px solid #10b981',
                            color: '#10b981',
                            fontSize: '13px',
                            fontWeight: '500'
                        }}
                    >
                        {isSaving ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <>
                                <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                <span>Save </span>
                            </>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="saveAllBtn">
                        Save All Changes
                    </UncontrolledTooltip>

                    <Button
                        id="cancelAllBtn"
                        onClick={handleCancelAll}
                        disabled={isSaving}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: '#ffe6e6',
                            border: '1px solid #ef4444',
                            color: '#ef4444',
                            fontSize: '13px',
                            fontWeight: '500'
                        }}
                    >
                        <i className="ri-close-line" style={{ fontSize: '14px' }}></i>
                        <span>Cancel </span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="cancelAllBtn">
                        Cancel All Changes
                    </UncontrolledTooltip>
                </div>
            )}
            <ToastContainer />
        </div>
    );
};

export default SIP;