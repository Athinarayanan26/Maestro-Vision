import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Placeholder, FloatingLabel, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_SIP_CONFIG_DATA, UPDATE_SIP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SIP = () => {
    const deviceId = useParams().id;
    const [sipConfig, setSipConfig] = useState({});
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
        setEditingKeys(prev => {
            const newSet = new Set(prev);
            newSet.delete(key);
            return newSet;
        });
    };

    const handleCancelAll = () => {
        setEditingKeys(new Set());
    };

    const renderInputField = (key, value) => {
        if (typeof value === 'number') {
            return (
                <FloatingLabel controlId={`floatingInput-${key}`} label="Range: 0-1">
                    <Form.Control
                        type="number"
                        value={value}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        min={0}
                        max={1}
                        step="0.1"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        isInvalid={!!inputError[key]}
                        disabled={isSaving}
                    />
                    <Form.Control.Feedback type="invalid">
                        {inputError[key]}
                    </Form.Control.Feedback>
                </FloatingLabel>
            );
        } else if (typeof value === 'boolean') {
            return (
                <Form.Check
                    type="switch"
                    checked={value}
                    onChange={(e) => handleInputChange(key, e.target.checked)}
                    disabled={isSaving}
                />
            );
        } else {
            return (
                <Form.Control
                    type="text"
                    value={value}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    disabled={isSaving}
                />
            );
        }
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
        <div>
            <ToastContainer pauseOnFocusLoss={false} />
            <div className="d-flex justify-content-end mb-3">
                {editingKeys.size > 0 && (
                    <>
                        <button 
                            className="btn btn-success me-2" 
                            onClick={handleSaveAll} 
                            disabled={!hasChanges || isSaving || Object.keys(inputError).some(key => !!inputError[key])}
                        >
                            {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line text-success"></i>}
                        </button>
                        <button 
                            className="btn btn-danger" 
                            onClick={handleCancelAll}
                            disabled={isSaving}
                        >
                            <i className="ri-close-line text-danger"></i>
                        </button>
                    </>
                )}
            </div>
            <Table bordered hover>
                <tbody>
                    {Object.entries(sipConfig).map(([key, value]) => (
                        <tr key={key}>
                            <td>{key}</td>
                            <td>
                                {editingKeys.has(key) ? renderInputField(key, value) : value.toString()}
                            </td>
                            <td>
                                {editingKeys.has(key) ? (
                                    <>
                                        <button onClick={() => handleSave(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }} disabled={!!inputError[key] || isSaving}>
                                            {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line text-success"></i>}
                                        </button>{' '}
                                        <button onClick={() => handleCancel(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }} disabled={isSaving}>
                                            <i className="ri-close-line text-danger"></i>
                                        </button>
                                    </>
                                ) : (
                                    <button onClick={() => handleEdit(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>
                                        <i className="ri-edit-line text-primary"></i>
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default SIP;
