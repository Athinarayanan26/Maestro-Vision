import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Toast, ToastContainer, Placeholder, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_GRE_CONFIG_DATA, UPDATE_GRE_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const GRE = () => {
    const deviceId = useParams().id;
    const [greConfig, setGreConfig] = useState({});
    const [editingKey, setEditingKey] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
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
            toast.error('Cannot save. Value must be 0 or 1.', { toastId: 'validation-error', pauseOnFocusLoss: false });
            return;
        }

        setIsSaving(true);
        try {
            const updatedData = { ...greConfig };
            const oldValue = updatedData[key];
            updatedData[key] = greConfig[key];

            const response = await axios.post(UPDATE_GRE_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                "Gre Ppp Eth Enable": updatedData["Gre Ppp Eth Enable"],
            });

            if (response?.statusCode === 200) {
                setEditingKey(null);
                toast.success(`${key} modified from ${oldValue} to ${greConfig[key]} successfully`, { toastId: 'save-success', pauseOnFocusLoss: false });
                await fetchGreConfig();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || "Failed to save changes";
                toast.error(errorMessage, { toastId: 'save-error', pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error saving GRE config:', error);
            toast.error(`Error saving configuration for ${key}`, { toastId: 'save-error', pauseOnFocusLoss: false });
        } finally {
            setIsSaving(false);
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
                    disabled={isSaving}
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
                                        <button onClick={() => handleSave(key)} disabled={isSaving} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>
                                            {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line text-success"></i>}
                                        </button>{' '}
                                        <button onClick={() => handleCancel(key)} disabled={isSaving} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>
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

            <ToastContainer pauseOnFocusLoss={false} />
        </div>
    );
};

export default GRE;
