import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Toast, ToastContainer, Placeholder } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_GTPV2_CONFIG_DATA, UPDATE_GTPV2_CONFIG_DATA } from '../../../../../helpers/url_helper';
const GTPV2 = () => {
    const deviceId = useParams().id;
    const [gtpv2Config, setGtpv2Config] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchGtpv2Config();
    }, []);

    const fetchGtpv2Config = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GTPV2_CONFIG_DATA, {
                deviceId: deviceId
            });
            setGtpv2Config(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching GTPV2 config:', error);
            setToastMessage('Error fetching GTPV2 configuration');
            setShowToast(true);
            setIsLoading(false);
        }
    };

    const handleInputChange = (value) => {
        setGtpv2Config(prevConfig => ({
            ...prevConfig,
            "GTPV2 Enable": parseInt(value)
        }));
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            await axios.post(UPDATE_GTPV2_CONFIG_DATA, {
                deviceId: deviceId,
                "GTPV2 Enable": gtpv2Config["GTPV2 Enable"]
            });
            setIsEditing(false);
            setToastMessage(`GTPV2 Enable modified to ${gtpv2Config["GTPV2 Enable"]} - Success`);
            setShowToast(true);
            
            await fetchGtpv2Config();
        } catch (error) {
            console.error('Error saving GTPV2 config:', error);
            setToastMessage(`Error saving configuration - Failed`);
            setShowToast(true);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        fetchGtpv2Config();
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
                    <tr>
                        <td>GTPV2 Enable</td>
                        <td>
                            {isEditing ? (
                                <Form.Control
                                    type="number"
                                    value={gtpv2Config["GTPV2 Enable"]}
                                    onChange={(e) => handleInputChange(e.target.value)}
                                    min={0}
                                    max={1}
                                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                />
                            ) : (
                                gtpv2Config["GTPV2 Enable"]
                            )}
                        </td>
                        <td>
                            {isEditing ? (
                                <>
                                    <button onClick={handleSave} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}><i className="ri-save-line"></i></button>
                                    <button onClick={handleCancel} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}><i className="ri-close-line"></i></button>
                                </>
                            ) : (
                                <button onClick={handleEdit} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}><i className="ri-edit-line"></i></button>
                            )}
                        </td>
                    </tr>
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

export default GTPV2;
