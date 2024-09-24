import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Placeholder, FloatingLabel } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_SIP_CONFIG_DATA, UPDATE_SIP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SIP = () => {
    const deviceId = useParams().id;
    const [sipConfig, setSipConfig] = useState({});
    const [editingKey, setEditingKey] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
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
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching SIP config:', error);
            toast.error('Error fetching SIP configuration');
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
    };

    const handleEdit = (key) => {
        setEditingKey(key);
    };

    const handleSave = async (key) => {
        if (inputError[key]) return;
        try {
            const updatedData = { ...sipConfig };
            const oldValue = updatedData[key];
            updatedData[key] = sipConfig[key];

            await axios.post(UPDATE_SIP_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                "Sip Decode Switch": updatedData["Sip Decode Switch"],
                "Sip Unidirectional Assoc Switch": updatedData["Sip Unidirectional Assoc Switch"],
            });
            setEditingKey(null);
            toast.success(`${key} modified from ${oldValue} to ${sipConfig[key]} - Success`);
            
            await fetchSipConfig();
        } catch (error) {
            console.error('Error saving SIP config:', error);
            toast.error(`Error saving configuration for ${key} - Failed`);
        }
    };

    const handleCancel = (key) => {
        setEditingKey(null);
        fetchSipConfig();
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
                />
            );
        } else {
            return (
                <Form.Control
                    type="text"
                    value={value}
                    onChange={(e) => handleInputChange(key, e.target.value)}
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
            <ToastContainer/>
            <Table bordered hover>
                <tbody>
                    {Object.entries(sipConfig).map(([key, value]) => (
                        <tr key={key}>
                            <td>{key}</td>
                            <td>
                                {editingKey === key ? renderInputField(key, value) : value.toString()}
                            </td>
                            <td>
                                {editingKey === key ? (
                                    <>
                                        <button onClick={() => handleSave(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }} disabled={!!inputError[key]}><i className="ri-save-line text-success"></i></button>{' '}
                                        <button onClick={() => handleCancel(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}><i className="ri-close-line text-danger"></i></button>
                                    </>
                                ) : (
                                    <button onClick={() => handleEdit(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}><i className="ri-edit-line text-primary"></i></button>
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
