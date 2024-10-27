import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Placeholder, FloatingLabel, Spinner, Table } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_SIP_CONFIG_DATA, UPDATE_SIP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SIP = () => {
    const deviceId = useParams().id;
    const [sipConfig, setSipConfig] = useState({});
    const [editedConfig, setEditedConfig] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [inputError, setInputError] = useState({});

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
            setEditedConfig({});
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching SIP config:', error);
            setIsLoading(false);
        }
    };

    const handleInputChange = (key, value) => {
        const parsedValue = typeof sipConfig[key] === 'number' ? parseFloat(value) : value;
        
        if (typeof sipConfig[key] === 'number' && (parsedValue < 0 || parsedValue > 1)) {
            setInputError(prev => ({
                ...prev,
                [key]: 'Value must be between 0 - 1'
            }));
        } else {
            setInputError(prev => ({
                ...prev,
                [key]: ''
            }));
        }

        setEditedConfig(prev => ({
            ...prev,
            [key]: parsedValue
        }));
    };

    const handleSave = async () => {
        if (Object.keys(inputError).some(key => !!inputError[key])) return;
        
        setIsSaving(true);
        try {
            const response = await axios.post(UPDATE_SIP_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                ...editedConfig
            });

            if (response?.statusCode === 200) {
                toast.success("Changes saved successfully", { toastId: 'save-success', pauseOnFocusLoss: false });
                await fetchSipConfig();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || "Failed to save changes";
                toast.error(errorMessage, { toastId: 'save-error', pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error saving SIP config:', error);
            toast.error("Failed to save changes", { toastId: 'save-error', pauseOnFocusLoss: false });
        } finally {
            setIsSaving(false);
        }
    };

    const renderInputField = (key, value) => {
        const isEdited = key in editedConfig;
        const displayValue = isEdited ? editedConfig[key] : value;

        if (typeof value === 'number') {
            return (
                <Form.Check
                    type="switch"
                    checked={displayValue === 1}
                    onChange={(e) => handleInputChange(key, e.target.checked ? 1 : 0)}
                    disabled={isSaving}
                />
            );
        } else if (typeof value === 'boolean') {
            return (
                <Form.Check
                    type="switch"
                    checked={displayValue}
                    onChange={(e) => handleInputChange(key, e.target.checked)}
                    disabled={isSaving}
                />
            );
        }
        return (
            <Form.Control
                type="text"
                value={displayValue}
                onChange={(e) => handleInputChange(key, e.target.value)}
                disabled={isSaving}
            />
        );
    };

    if (isLoading) {
        return (
            <div className='d-flex flex-column'>
                <Placeholder animation="glow">
                    <Placeholder style={{ width: '100%' }} />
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

    // Split config entries into chunks of 3 for 2 rows, 3 columns layout
    const configEntries = Object.entries(sipConfig);
    const firstRow = configEntries.slice(0, 3);
    const secondRow = configEntries.slice(3, 6);

    return (
        <div>
            <div className="d-flex justify-content-end mb-3">
                <button 
                    className="btn btn-success"
                    onClick={handleSave}
                    disabled={isSaving || Object.keys(editedConfig).length === 0 || Object.keys(inputError).some(key => !!inputError[key])}
                >
                    {isSaving ? <Spinner size="sm" /> : 'Save Changes'}
                </button>
            </div>

            <Table bordered hover responsive>
                <tbody>
                    <tr>
                        {firstRow.map(([key, value]) => (
                            <td key={key} style={{width: '33.33%'}}>
                                <div className="d-flex justify-content-between align-items-center">
                                    <strong>{key}:</strong>
                                    <div className="ms-2" style={{minWidth: '120px'}}>
                                        {renderInputField(key, value)}
                                    </div>
                                </div>
                            </td>
                        ))}
                    </tr>
                    <tr>
                        {secondRow.map(([key, value]) => (
                            <td key={key} style={{width: '33.33%'}}>
                                <div className="d-flex justify-content-between align-items-center">
                                    <strong>{key}:</strong>
                                    <div className="ms-2" style={{minWidth: '120px'}}>
                                        {renderInputField(key, value)}
                                    </div>
                                </div>
                            </td>
                        ))}
                    </tr>
                </tbody>
            </Table>
        </div>
    );
};

export default SIP;
