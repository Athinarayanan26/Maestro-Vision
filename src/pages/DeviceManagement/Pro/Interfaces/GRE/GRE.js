import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Toast, ToastContainer, Placeholder } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_GRE_CONFIG_DATA, UPDATE_GRE_CONFIG_DATA } from '../../../../../helpers/url_helper';

const GRE = () => {
    const deviceId = useParams().id;
    const [greConfig, setGreConfig] = useState({});
    const [editingKey, setEditingKey] = useState(null);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [inputError, setInputError] = useState('');

    useEffect(() => {
        fetchGreConfig();
    }, []);

    const fetchGreConfig = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GRE_CONFIG_DATA, {
                deviceId: deviceId
            });
            setGreConfig(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching GRE config:', error);
            setToastMessage('Error fetching GRE configuration');
            setShowToast(true);
            setIsLoading(false);
        }
    };

    const handleInputChange = (key, value) => {
        const numValue = parseInt(value);
        if (numValue < 0 || numValue > 1) {
            setInputError('Value must be 0 or 1');
        } else {
            setInputError('');
        }
        setGreConfig(prevConfig => ({
            ...prevConfig,
            [key]: typeof prevConfig[key] === 'number' ? numValue : value
        }));
    };

    const handleEdit = (key) => {
        setEditingKey(key);
        setInputError('');
    };

    const handleSave = async (key) => {
        if (inputError) {
            setToastMessage('Cannot save. Value must be 0 or 1.');
            setShowToast(true);
            return;
        }
        try {
            const updatedData = { ...greConfig };
            const oldValue = updatedData[key];
            updatedData[key] = greConfig[key];

            await axios.post(UPDATE_GRE_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                "Gre Ppp Eth Enable": updatedData["Gre Ppp Eth Enable"],
            });
            setEditingKey(null);
            setToastMessage(`${key} modified from ${oldValue} to ${greConfig[key]} - Success`);
            setShowToast(true);
            
            await fetchGreConfig();
        } catch (error) {
            console.error('Error saving GRE config:', error);
            setToastMessage(`Error saving configuration for ${key} - Failed`);
            setShowToast(true);
        }
    };

    const handleCancel = (key) => {
        setEditingKey(null);
        setInputError('');
        fetchGreConfig();
    };

    const renderInputField = (key, value) => {
        return (
            <Form.Group>
                <Form.Control
                    type="number"
                    value={value}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                    min={0}
                    max={1}
                    step={1}
                    isInvalid={!!inputError}
                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                />
                <Form.Control.Feedback type="invalid">
                    {inputError}
                </Form.Control.Feedback>
            </Form.Group>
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

    return (
        <div>
            <Table bordered hover>
                <tbody>
                    {Object.entries(greConfig).map(([key, value]) => (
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
                style={{ zIndex: 1 }}
            >
                <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide>
                    <Toast.Header>
                        <strong className="me-auto">Notification</strong>
                    </Toast.Header>
                    <Toast.Body>{toastMessage}</Toast.Body>
                </Toast>
            </ToastContainer>
        </div>
    );
};

export default GRE;
