import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Toast, ToastContainer } from 'react-bootstrap';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { useParams } from 'react-router-dom';
const HTTPConfig = () => {
    const deviceId = useParams().id;
    const [httpConfig, setHttpConfig] = useState({
        "Decode Http2 Enable": 0,
        "Decode Http Enable": 1,
        "Http Body Slice Bytes": 10240
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        fetchHttpConfig();
    }, []);

    const fetchHttpConfig = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_CONFIG_DATA, {
                deviceId: deviceId
            });
            setHttpConfig(response);
        } catch (error) {
            console.error('Error fetching HTTP config:', error);
            setToastMessage('Error fetching HTTP config');
            setShowToast(true);
        }
        setIsLoading(false);
    };

    const handleInputChange = (key, value) => {
        setHttpConfig(prevConfig => ({
            ...prevConfig,
            [key]: value
        }));
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            await axios.post(GET_HTTP_CONFIG_DATA, {
                deviceId: deviceId,
                isUpdate: true,
                ...httpConfig
            });
            setIsEditing(false);
            setToastMessage('HTTP configuration updated successfully');
            setShowToast(true);
            await fetchHttpConfig();
        } catch (error) {
            console.error('Error saving HTTP config:', error);
            setToastMessage('Error saving HTTP config');
            setShowToast(true);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        fetchHttpConfig();
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div>
            <Table bordered hover>

                <tbody>
                    {Object.entries(httpConfig).map(([key, value]) => (
                        <tr key={key}>
                            <td>{key}</td>
                            <td>
                                {isEditing ? (
                                    <Form.Control
                                        type="number"
                                        value={value}
                                        onChange={(e) => handleInputChange(key, parseInt(e.target.value))}
                                        min={0}
                                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                    />
                                ) : (
                                    value
                                )}
                            </td>
                            <td>
                                {isEditing ? (
                                    <>
                                        <Button variant="link" onClick={handleSave}><i className="ri-save-line"></i></Button>
                                        <Button variant="link" onClick={handleCancel}><i className="ri-close-line"></i></Button>
                                    </>
                                ) : (
                                    <Button variant="link" onClick={handleEdit}><i className="ri-edit-line"></i></Button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <ToastContainer position="top-end">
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

export default HTTPConfig;
