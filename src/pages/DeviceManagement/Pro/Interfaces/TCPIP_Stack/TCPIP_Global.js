import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_GLOBAL_CONFIG, UPDATE_TCPIP_STACK_GLOBAL_CONFIG } from '../../../../../helpers/url_helper';
import { Placeholder, Button, Input, Spinner, UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';

const TCPIP_Global = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editedValue, setEditedValue] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const deviceId = useParams().id;

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCPIP_STACK_GLOBAL_CONFIG, {
                deviceId: deviceId 
            });
            setServiceData(response);
            setEditedValue(response["Tcp Default Mss"]);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const handleInputChange = (value) => {
        setEditedValue(value);
        if (!isEditing) setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditedValue(serviceData["Tcp Default Mss"]);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const response = await axios.post(UPDATE_TCPIP_STACK_GLOBAL_CONFIG, {
                isUpdate: true,
                deviceId: deviceId,
                "Tcp Default Mss": parseInt(editedValue)
            });
            
            if (response?.statusCode === 200) {
                toast.success('TCP Default MSS updated successfully', {
                    toastId: 'update-tcpip-global-success',
                    pauseOnFocusLoss: false
                });
                await fetchData();
                setIsEditing(false);
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Error saving changes. Please try again.';
                toast.error(errorMessage, {
                    toastId: 'update-tcpip-global-error',
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error updating data:', error);
            toast.error('Error saving changes. Please try again.', {
                toastId: 'update-tcpip-global-error',
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) return (
        <div className="d-flex justify-content-center p-4">
            <Spinner color="primary" />
        </div>
    );

    if (!serviceData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    return (
        <div className="p-3">
            <div style={{
                padding: '16px',
                background: '#fff',
                borderRadius: '6px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
                   <h6 className="mb-3" style={{ 
                    fontSize: '15px', 
                    color: '#333',
                    fontWeight: '600' 
                }}>
                    Global Setting
                </h6>
                <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
                        <span style={{ 
                            fontSize: '14px', 
                            color: '#333',
                            fontWeight: '500',
                            minWidth: '120px'
                        }}>
                            TCP Default MSS
                        </span>
                        <div style={{ width: '200px' }}>
                            <Input
                                type="number"
                                value={editedValue}
                                onChange={(e) => handleInputChange(e.target.value)}
                                disabled={isSaving}
                                onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                                style={{
                                    height: '35px',
                                    borderRadius: '6px',
                                    fontSize: '0.9rem',
                                    backgroundColor: '#fff',
                                    border: '1px solid #dee2e6'
                                }}
                            />
                        </div>
                        {isEditing && (
                            <div className="d-flex gap-2">
                                <Button 
                                    id="saveBtn"
                                    onClick={handleSave}
                                    disabled={isSaving}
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
                                <UncontrolledTooltip placement="bottom" target="saveBtn">
                                    Save Changes
                                </UncontrolledTooltip>

                                <Button 
                                    id="cancelBtn"
                                    onClick={handleCancel}
                                    disabled={isSaving}
                                    style={{
                                        width: '28px',
                                        height: '28px',
                                        padding: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '4px',
                                        background: '#ffe6e6',
                                        border: '1px solid #ef4444',
                                        color: '#ef4444'
                                    }}
                                >
                                    <i className="ri-close-line" style={{ fontSize: '14px' }}></i>
                                </Button>
                                <UncontrolledTooltip placement="bottom" target="cancelBtn">
                                    Cancel Changes
                                </UncontrolledTooltip>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TCPIP_Global;