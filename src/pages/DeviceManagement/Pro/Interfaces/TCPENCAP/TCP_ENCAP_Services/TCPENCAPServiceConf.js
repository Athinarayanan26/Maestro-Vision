import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_CONFIG, UPDATE_TCP_ENCAP_SERVICE_CONFIG, DELETE_TCP_ENCAP_SERVICE_CONFIG } from '../../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input, UncontrolledTooltip, FormFeedback, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';

const TCP_ENCAP_ServiceConf = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editedValues, setEditedValues] = useState({});
    const [savingRows, setSavingRows] = useState(false);
    const [deletingRows, setDeletingRows] = useState({});
    const [validationErrors, setValidationErrors] = useState({});
    const deviceId = useParams().id;

    useEffect(() => {
        fetchData();
    }, [deviceId])

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCP_ENCAP_SERVICE_CONFIG, {
                deviceId: deviceId
            })
            setServiceData(response?.tcpencapserver)
            initializeEditedValues(response?.tcpencapserver)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error)
            setError(error)
            setLoading(false)
        }
    }

    const initializeEditedValues = (data) => {
        const initialValues = {};
        Object.keys(data || {}).forEach(id => {
            initialValues[id] = data[id][0];
        });
        setEditedValues(initialValues);
    };

    const validateField = (key, value) => {
        switch(key) {
            case 'DPort':
                return value >= 0 && value <= 65535 ? '' : 'Port must be between 0-65535';
            case 'Stream Cnt':
                return value >= 0 && value <= 256 ? '' : 'Stream count must be between 0-256';
            default:
                return '';
        }
    }

    const handleInputChange = (id, key, value) => {
        setEditedValues(prev => ({
            ...prev,
            [id]: { ...(prev[id] || {}), [key]: value }
        }));

        const error = validateField(key, value);
        setValidationErrors(prev => ({
            ...prev,
            [id]: { ...(prev[id] || {}), [key]: error }
        }));
    };

    const handleRevert = (id) => {
        setEditedValues(prev => ({
            ...prev,
            [id]: serviceData[id][0]
        }));
        setValidationErrors(prev => ({
            ...prev,
            [id]: {}
        }));
    };

    const handleDelete = async (id) => {
        setDeletingRows(prev => ({...prev, [id]: true}));
        try {
            const response = await axios.post(DELETE_TCP_ENCAP_SERVICE_CONFIG, {
                deviceId,
                id
            });

            if (response?.statusCode === 200) {
                toast.success("Configuration deleted successfully", {
                    toastId: `delete-success-${id}`,
                    pauseOnFocusLoss: false
                });
                fetchData();
            } else {
                toast.error(response?.message || "Delete failed", {
                    toastId: `delete-error-${id}`,
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Failed to delete configuration", {
                toastId: `delete-error-${id}`,
                pauseOnFocusLoss: false
            });
        } finally {
            setDeletingRows(prev => ({...prev, [id]: false}));
        }
    };

    const handleGlobalSave = async () => {
        setSavingRows(true);
        try {
            const updatedInterfaces = {};
            
            Object.keys(editedValues).forEach(id => {
                const originalValues = serviceData[id]?.[0] || {};
                const updatedValues = editedValues[id];
                
                const changedFields = {};
                for (const key in updatedValues) {
                    if (updatedValues[key] !== originalValues[key]) {
                        changedFields[key] = updatedValues[key];
                    }
                }
                
                if (Object.keys(changedFields).length > 0) {
                    updatedInterfaces[id] = [changedFields];
                }
            });

            if (Object.keys(updatedInterfaces).length === 0) {
                toast.info("No changes to save", {
                    toastId: "no-changes",
                    pauseOnFocusLoss: false
                });
                return;
            }

            const payload = {
                deviceId,
                isUpdate: true,
                tcpencapserver: updatedInterfaces
            };

            const response = await axios.post(UPDATE_TCP_ENCAP_SERVICE_CONFIG, payload);
            
            if (response?.statusCode === 200) {
                toast.success("All configurations updated successfully", {
                    toastId: "update-success-global",
                    pauseOnFocusLoss: false
                });
                fetchData();
            } else {
                toast.error(response?.message || "Update failed", {
                    toastId: "update-error-global",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Failed to update configurations", {
                toastId: "update-error-global",
                pauseOnFocusLoss: false
            });
        } finally {
            setSavingRows(false);
        }
    };

    const renderTable = () => {
        if (!serviceData) return null;

        const allKeys = Object.keys(serviceData);
        const fields = ["Intf ID", "DPort", "SIP", "DIP", "Gateway", "SMAC", "DMAC", "Stream Cnt"];

        return (
            <>
                <div className="d-flex justify-content-end mb-3">
                    <Button
                        id="global-save"
                        color="success"
                        className="btn-sm"
                        onClick={handleGlobalSave}
                        disabled={savingRows || Object.values(validationErrors).some(errors => Object.keys(errors).length > 0)}
                    >
                        {savingRows ? (
                            <Spinner size="sm" />
                        ) : (
                            <i className="ri-save-line me-1"></i>
                        )}
                        Save All Changes
                    </Button>
                    <UncontrolledTooltip target="global-save">
                        Save all modified interfaces
                    </UncontrolledTooltip>
                </div>
                <Table bordered hover responsive>
                    <thead>
                        <tr>
                            <th>ID</th>
                            {fields.map(field => <th key={field}>{field}</th>)}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allKeys.map(key => {
                            const deleteButtonId = `delete-button-${key}`;
                            const revertButtonId = `revert-button-${key}`;
                            return (
                                <tr key={key}>
                                    <td>{key}</td>
                                    {fields.map(field => (
                                        <td key={field}>
                                            <Input
                                                type={field === "DPort" || field === "Stream Cnt" ? "number" : "text"}
                                                value={editedValues[key]?.[field] || ''}
                                                onChange={(e) => handleInputChange(key, field, e.target.value)}
                                                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                                invalid={!!validationErrors[key]?.[field]}
                                            />
                                            {validationErrors[key]?.[field] && 
                                                <FormFeedback>{validationErrors[key][field]}</FormFeedback>
                                            }
                                        </td>
                                    ))}
                                    <td>
                                        <Button
                                            id={revertButtonId}
                                            color="warning"
                                            className="btn-sm me-2"
                                            onClick={() => handleRevert(key)}
                                        >
                                            <i className="ri-refresh-line"></i>
                                        </Button>
                                        <UncontrolledTooltip target={revertButtonId}>
                                            Revert changes
                                        </UncontrolledTooltip>
                                        
                                        <Button
                                            id={deleteButtonId}
                                            color="danger"
                                            className="btn-sm"
                                            onClick={() => handleDelete(key)}
                                            disabled={deletingRows[key]}
                                        >
                                            {deletingRows[key] ? (
                                                <Spinner size="sm" />
                                            ) : (
                                                <i className="ri-delete-bin-line"></i>
                                            )}
                                        </Button>
                                        <UncontrolledTooltip target={deleteButtonId}>
                                            Delete
                                        </UncontrolledTooltip>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </Table>
            </>
        );
    };

    if (loading) return (
        <div className='d-flex flex-column'>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
        </div>
    );

    return (
        <div className="table-responsive">
            {renderTable()}
        </div>
    )
}

export default TCP_ENCAP_ServiceConf
