import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_CONFIG, UPDATE_TCP_ENCAP_SERVICE_CONFIG, DELETE_TCP_ENCAP_SERVICE_CONFIG } from '../../../../../../helpers/url_helper';
import {  Table, Button, Input, UncontrolledTooltip, FormFeedback, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import { buttonStyles, iconStyles } from '../../../CommonStyle';
import { snmpInformsStyles } from '../../../CommonStyle';
import { useDeviceManagement } from '../../../../Context/DeviceManagementContext';

const TCP_ENCAP_ServiceConf = React.forwardRef((props, ref) => {
    const { isAdmin } = useDeviceManagement();
    const [serviceData, setServiceData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editedValues, setEditedValues] = useState({});
    const [savingRows, setSavingRows] = useState(false);
    const [deletingRows, setDeletingRows] = useState({});
    const [validationErrors, setValidationErrors] = useState({});
    const [selectedRows, setSelectedRows] = useState({});
    const [selectAll, setSelectAll] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const deviceId = useParams().id;

    // useEffect(() => {
    //     fetchData();
    // }, [deviceId])

    useEffect(() => {
        if (serviceData) {
            const allKeys = Object.keys(serviceData);
            const newSelectedRows = {};
            allKeys.forEach(key => {
                newSelectedRows[key] = selectAll;
            });
            setSelectedRows(newSelectedRows);
        }
    }, [selectAll, serviceData]);

    useEffect(() => {
        const checkForChanges = () => {
            for (const id in editedValues) {
                const original = serviceData[id]?.[0] || {};
                const edited = editedValues[id] || {};
                for (const key in edited) {
                    if (edited[key] !== original[key]) {
                        return true;
                    }
                }
            }
            return false;
        };
        setHasChanges(checkForChanges());
    }, [editedValues, serviceData]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_TCP_ENCAP_SERVICE_CONFIG, {
                deviceId
            });
            setServiceData(response?.tcpencapserver || {});
            setEditedValues({});
        } catch (error) {
            console.error('Error fetching data:', error);
            setError(error);
            setServiceData({});
        } finally {
            setLoading(false);
        }
    }

    const getTotalStreamCount = (currentId, newValue) => {
        let total = 0;
        Object.keys(editedValues).forEach(id => {
            if (id === currentId) {
                total += parseInt(newValue) || 0;
            } else {
                const streamCount = editedValues[id] && editedValues[id]['Stream Cnt'] ? parseInt(editedValues[id]['Stream Cnt']) : 0;
                total += streamCount;
            }
        });
        return total;
    };

    const validateField = (key, value, id) => {
        let error = '';
        switch (key) {
            case 'DPort': {
                error = value >= 0 && value <= 65535 ? '' : 'Port must be between 0-65535';
                break;
            }
            case 'Stream Cnt': {
                const totalStreams = getTotalStreamCount(id, value);
                if (value < 0) error = 'Stream count must be greater than 0';
                else if (totalStreams > 256) error = 'Total stream count across all servers cannot exceed 256';
                break;
            }
            default:
                error = '';
        }
        return error;
    }

    const handleInputChange = (id, key, value) => {
        setEditedValues(prev => ({
            ...prev,
            [id]: { ...(prev[id] || {}), [key]: value }
        }));

        const error = validateField(key, value, id);
        setValidationErrors(prev => ({
            ...prev,
            [id]: { ...(prev[id] || {}), [key]: error }
        }));
    };

    const handleRevert = (id) => {
        setEditedValues(prev => {
            const newValues = { ...prev };
            delete newValues[id];
            return newValues;
        });
        setValidationErrors(prev => ({
            ...prev,
            [id]: {}
        }));
    };

    const handleDelete = async (id) => {
        setDeletingRows(prev => ({ ...prev, [id]: true }));
        try {
            const response = await axios.delete(DELETE_TCP_ENCAP_SERVICE_CONFIG, {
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
            setDeletingRows(prev => ({ ...prev, [id]: false }));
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
                        if (key === 'Stream Cnt' || key === 'DPort') {
                            changedFields[key] = parseInt(updatedValues[key]);
                        } else {
                            changedFields[key] = updatedValues[key];
                        }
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
                fetchData();
            }
        } catch (error) {
            toast.error("Failed to update configurations", {
                toastId: "update-error-global",
                pauseOnFocusLoss: false
            });
            fetchData();
        } finally {
            setSavingRows(false);
        }
    };

    const handleRowSelect = (id) => {
        setSelectedRows(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const handleSelectAll = () => {
        setSelectAll(!selectAll);
    };

    const renderTable = () => {
        const allKeys = Object.keys(serviceData).sort((a, b) => a - b);
        const fields = [
            "Intf ID",
            "DPort",
            "SIP",
            "DIP", 
            "Gateway",
            "SMAC",
            "DMAC",
            "Stream Cnt"
        ];

        return (
            <>
                <Table bordered striped hover responsive>
                    <thead>
                        <tr>
                            {isAdmin && (
                            <th>
                                <Input
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={handleSelectAll}
                                />
                                </th>
                            )}
                            <th>ID</th>
                            {fields.map(field => <th key={field}>{field}</th>)}
                            {isAdmin && (
                            <th>
                                <div className="d-flex ">
                                    <Button
                                        style={{ ...buttonStyles.base, ...buttonStyles.saveButton }}
                                        onClick={handleGlobalSave}
                                        disabled={savingRows || !hasChanges }
                                        id="global-save"
                                    >
                                        {savingRows ?
                                            <Spinner size="sm" style={iconStyles.spinner} /> :
                                            <i className="ri-save-line me-1" style={iconStyles.base} />
                                        }
                                    </Button>
                                    <UncontrolledTooltip target="global-save">
                                        Save all modified interfaces
                                    </UncontrolledTooltip>
                                </div>
                                </th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={fields.length + 3} className="text-center">
                                    <Spinner color="primary" />
                                </td>
                            </tr>
                        ) : (
                            allKeys.map(key => {
                                const deleteButtonId = `delete-button-${key}`;
                                const revertButtonId = `revert-button-${key}`;
                                return (
                                    <tr key={key}>
                                        {isAdmin && (
                                        <td>
                                            <Input
                                                type="checkbox"
                                                checked={selectedRows[key] || false}
                                                onChange={() => handleRowSelect(key)}
                                            />
                                            </td>
                                        )}
                                        <td>{key}</td>
                                        {fields.map(field => {
                                            const fieldName = field;
                                            const currentValue = serviceData[key]?.[0]?.[fieldName] || '';
                                            return (
                                                <td key={field}>
                                                    {selectedRows[key] ? (
                                                        <>
                                                            <Input
                                                                type={fieldName === "DPort" || fieldName === "Stream Cnt" ? "number" : "text"}
                                                                value={editedValues[key]?.[fieldName] || currentValue}
                                                                onChange={(e) => handleInputChange(key, fieldName, e.target.value)}
                                                                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                                                invalid={!!validationErrors[key]?.[fieldName]}
                                                            />
                                                            {validationErrors[key]?.[fieldName] &&
                                                                <FormFeedback>{validationErrors[key][fieldName]}</FormFeedback>
                                                            }
                                                        </>
                                                    ) : (
                                                        currentValue
                                                    )}
                                                </td>
                                            );
                                        })}
                                        {isAdmin && (
                                        <td>
                                            <div className="d-flex gap-2">
                                                {selectedRows[key] && (
                                                    <>
                                                        <Button
                                                            style={{ ...buttonStyles.base, ...buttonStyles.resetButton }}
                                                            onClick={() => handleRevert(key)}
                                                            id={revertButtonId}
                                                            disabled={savingRows}
                                                        >
                                                            <i className="ri-refresh-line" style={iconStyles.base} />
                                                        </Button>
                                                        <UncontrolledTooltip target={revertButtonId}>
                                                            Revert changes
                                                        </UncontrolledTooltip>
                                                    </>
                                                )}
                                                <Button
                                                    style={{ ...buttonStyles.base, ...snmpInformsStyles.deleteButton }}
                                                    onClick={() => handleDelete(key)}
                                                    disabled={deletingRows[key] || savingRows}
                                                    id={deleteButtonId}
                                                >
                                                    {deletingRows[key] ?
                                                        <Spinner size="sm" style={iconStyles.spinner} /> :
                                                        <i className="ri-delete-bin-line" style={iconStyles.base} />
                                                    }
                                                </Button>
                                                <UncontrolledTooltip target={deleteButtonId}>
                                                    Delete
                                                </UncontrolledTooltip>
                                            </div>
                                            </td>
                                        )}
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </Table>
            </>
        );
    };

    // Expose fetchData to parent
    React.useImperativeHandle(ref, () => ({
        fetchData
    }));

    return (
        <div className="table-responsive">
            {renderTable()}
        </div>
    )
})

TCP_ENCAP_ServiceConf.displayName = 'TCP_ENCAP_ServiceConf';

export default TCP_ENCAP_ServiceConf
