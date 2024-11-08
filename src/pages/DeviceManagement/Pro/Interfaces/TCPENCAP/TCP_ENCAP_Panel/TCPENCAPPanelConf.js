import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_PANEL_CONFIG, UPDATE_TCP_ENCAP_PANEL_CONFIG, DELETE_TCP_ENCAP_PANEL_CONFIG } from '../../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input, UncontrolledTooltip, FormFeedback, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';

const TCP_ENCAP_PanelConf = () => {
    const [panelData, setPanelData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editedValues, setEditedValues] = useState({});
    const [saving, setSaving] = useState(false);
    const [deletingRows, setDeletingRows] = useState({});
    const [validationErrors, setValidationErrors] = useState({});
    const deviceId = useParams().id;

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCP_ENCAP_PANEL_CONFIG, {
                deviceId: deviceId
            });
            setPanelData(response?.tcpencapintf);
            setEditedValues(response?.tcpencapintf || {});
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const validateField = (field, value) => {
        switch(field) {
            case 'Listen Port':
                return value >= 0 && value <= 65535 ? '' : 'Port must be between 0-65535';
            case 'Passthrough Server ID':
                return value >= 0 && value <= 256 ? '' : 'Server ID must be between 0-256';
            default:
                return '';
        }
    };

    const handleInputChange = (id, field, value) => {
        let processedValue = value;
        if (field === 'Server On') {
            processedValue = value === 'true';
        }

        setEditedValues(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: processedValue
            }
        }));

        const error = validateField(field, value);
        setValidationErrors(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: error
            }
        }));
    };

    const handleRevert = (id) => {
        setEditedValues(prev => ({
            ...prev,
            [id]: {...panelData[id]}
        }));
        setValidationErrors(prev => ({
            ...prev,
            [id]: {}
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const payload = {
                deviceId,
                isUpdate: true,
                tcpencapintf: editedValues
            };

            const response = await axios.post(UPDATE_TCP_ENCAP_PANEL_CONFIG, payload);

            if (response?.statusCode === 200) {
                toast.success("Configuration updated successfully", {
                    toastId: 'update-success',
                    pauseOnFocusLoss: false
                });
                fetchData();
            } else {
                toast.error(response?.message || "Update failed", {
                    toastId: 'update-error',
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Failed to update configuration", {
                toastId: 'update-error',
                pauseOnFocusLoss: false
            });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        setDeletingRows(prev => ({...prev, [id]: true}));
        try {
            const response = await axios.post(DELETE_TCP_ENCAP_PANEL_CONFIG, {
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

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <Spinner color="primary" />
        </div>
    );

    if (!panelData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    return (
        <div>
            <div className="d-flex justify-content-end mb-3">
                <Button 
                    color="success"
                    onClick={handleSave}
                    disabled={saving}
                    id="saveAllBtn"
                >
                    {saving ? <Spinner size="sm" /> : <i className="ri-save-line me-1" />}
                    Save All Changes
                </Button>
                <UncontrolledTooltip target="saveAllBtn">
                    Save all configuration changes
                </UncontrolledTooltip>
            </div>

            <Table bordered responsive>
                <thead>
                    <tr>
                        <th>Interface ID</th>
                        <th>Listen Port</th>
                        <th>Passthrough Server ID</th>
                        <th>Passthrough Interface</th>
                        <th>Server On</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(panelData).map(([id, data]) => (
                        <tr key={id}>
                            <td>{id}</td>
                            <td>
                                <Input
                                    type="number"
                                    value={editedValues[id]?.['Listen Port'] || 0}
                                    onChange={(e) => handleInputChange(id, 'Listen Port', e.target.value)}
                                    onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                                    invalid={!!validationErrors[id]?.['Listen Port']}
                                />
                                <FormFeedback>{validationErrors[id]?.['Listen Port']}</FormFeedback>
                            </td>
                            <td>
                                <Input
                                    type="number"
                                    value={editedValues[id]?.['Passthrough Server ID'] || 0}
                                    onChange={(e) => handleInputChange(id, 'Passthrough Server ID', e.target.value)}
                                    onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                                    invalid={!!validationErrors[id]?.['Passthrough Server ID']}
                                />
                                <FormFeedback>{validationErrors[id]?.['Passthrough Server ID']}</FormFeedback>
                            </td>
                            <td>
                                <Input
                                    type="text"
                                    value={editedValues[id]?.['Passthrough Intf'] || 'null'}
                                    onChange={(e) => handleInputChange(id, 'Passthrough Intf', e.target.value)}
                                />
                            </td>
                            <td>
                                <Input
                                    type="select"
                                    value={editedValues[id]?.['Server On'].toString()}
                                    onChange={(e) => handleInputChange(id, 'Server On', e.target.value)}
                                >
                                    <option value="true">True</option>
                                    <option value="false">False</option>
                                </Input>
                            </td>
                            <td>
                                <div className="d-flex gap-2">
                                    <Button 
                                        color="warning"
                                        onClick={() => handleRevert(id)}
                                        id={`revert-${id}`}
                                    >
                                        <i className="ri-refresh-line" />
                                    </Button>
                                    <UncontrolledTooltip target={`revert-${id}`}>
                                        Revert changes for this interface
                                    </UncontrolledTooltip>
                                    
                                    <Button 
                                        color="danger"
                                        onClick={() => handleDelete(id)}
                                        disabled={deletingRows[id]}
                                        id={`delete-${id}`}
                                    >
                                        {deletingRows[id] ? <Spinner size="sm" /> : <i className="ri-delete-bin-line" />}
                                    </Button>
                                    <UncontrolledTooltip target={`delete-${id}`}>
                                        Delete configuration
                                    </UncontrolledTooltip>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default TCP_ENCAP_PanelConf;
