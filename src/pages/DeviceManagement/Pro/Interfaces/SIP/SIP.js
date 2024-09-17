import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Toast, ToastContainer, Placeholder, FloatingLabel } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_SIP_CONFIG_DATA, UPDATE_SIP_CONFIG_DATA } from '../../../../../helpers/url_helper';

const SIP = () => {
    const deviceId = useParams().id;
    const [sipConfig, setSipConfig] = useState({});
    const [editingKey, setEditingKey] = useState(null);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);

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
            setToastMessage('Error fetching SIP configuration');
            setShowToast(true);
            setIsLoading(false);
        }
    };

    const handleInputChange = (key, value) => {
        setSipConfig(prevConfig => ({
            ...prevConfig,
            [key]: typeof prevConfig[key] === 'number' ? parseFloat(value) : value
        }));
    };

    const handleEdit = (key) => {
        setEditingKey(key);
    };

    const handleSave = async (key) => {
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
            setToastMessage(`${key} modified from ${oldValue} to ${sipConfig[key]} - Success`);
            setShowToast(true);
            
            // Fetch the updated SIP config after successful save
            await fetchSipConfig();
        } catch (error) {
            console.error('Error saving SIP config:', error);
            setToastMessage(`Error saving configuration for ${key} - Failed`);
            setShowToast(true);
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
                    />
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
                                        <button onClick={() => handleSave(key)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}><i className="ri-save-line text-success"></i></button>{' '}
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

            <ToastContainer
                position="top-end"
                autoClose={3000}
                hideProgressBar={true}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            >
                <Toast
                    show={showToast}
                    onClose={() => setShowToast(false)}
                    delay={3000}
                    autohide
                    className="bg-white border-left-4 border-primary"
                    style={{ width: '300px' }}
                >
                    <Toast.Header className="bg-light">
                        <i className="ri-information-line text-primary me-2"></i>
                        
                        <small>Just now</small>
                    </Toast.Header>
                    <Toast.Body className="text-dark">{toastMessage}</Toast.Body>
                </Toast>
            </ToastContainer>
        </div>
    );
};

export default SIP;
