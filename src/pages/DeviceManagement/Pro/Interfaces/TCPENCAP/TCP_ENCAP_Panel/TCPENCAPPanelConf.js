import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_PANEL_CONFIG, UPDATE_TCP_ENCAP_PANEL_CONFIG, DELETE_TCP_ENCAP_PANEL_CONFIG } from '../../../../../../helpers/url_helper';
import { Table, Button, Input, UncontrolledTooltip, FormFeedback, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import { buttonStyles, iconStyles } from '../../../CommonStyle';
import { snmpInformsStyles } from '../../../CommonStyle';
import NoDataFound from '../../../NoData';
import { useDeviceManagement } from '../../../../Context/DeviceManagementContext';

const TCP_ENCAP_PanelConf = React.forwardRef((props, ref) => {
    const { isAdmin } = useDeviceManagement();
    const [panelData, setPanelData] = useState({});
    const [loading, setLoading] = useState(true);
    const [editedValues, setEditedValues] = useState({});
    const [modifiedFields, setModifiedFields] = useState({});
    const [saving, setSaving] = useState(false);
    const [deletingRows, setDeletingRows] = useState({});
    const [validationErrors, setValidationErrors] = useState({});
    const [selectedRows, setSelectedRows] = useState({});
    const deviceId = useParams().id;

    // useEffect(() => {
    //     fetchData();
    // }, [deviceId]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_TCP_ENCAP_PANEL_CONFIG, {
                deviceId: deviceId
            });
            const data = response?.tcpencapintf || {};
            setPanelData(data);
            setEditedValues(data);
            setModifiedFields({});
            setSelectedRows({});
        } catch (error) {
            console.error('Error fetching data:', error);
            setPanelData({});
            setEditedValues({});
        } finally {
            setLoading(false);
        }
    };

    const validateField = (field, value) => {
        switch (field) {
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

        setModifiedFields(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: true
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
            [id]: { ...panelData[id] }
        }));
        setModifiedFields(prev => ({
            ...prev,
            [id]: {}
        }));
        setValidationErrors(prev => ({
            ...prev,
            [id]: {}
        }));
        setSelectedRows(prev => ({
            ...prev,
            [id]: false
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const modifiedData = {};
            Object.keys(modifiedFields).forEach(id => {
                if (Object.keys(modifiedFields[id] || {}).length > 0) {
                    modifiedData[id] = {};
                    Object.keys(modifiedFields[id]).forEach(field => {
                        modifiedData[id][field] = editedValues[id][field];
                    });
                }
            });

            const payload = {
                deviceId,
                isUpdate: true,
                tcpencapintf: modifiedData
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
                fetchData();
            }
        } catch (error) {
            toast.error("Failed to update configuration", {
                toastId: 'update-error',
                pauseOnFocusLoss: false
            });
            fetchData();
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        setDeletingRows(prev => ({ ...prev, [id]: true }));
        try {
            const response = await axios.delete(DELETE_TCP_ENCAP_PANEL_CONFIG, {
                data: {
                    deviceId,
                    id
                }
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

    const handleSelectAll = (e) => {
        const isChecked = e.target.checked;
        const newSelectedRows = {};
        
        if (panelData && Object.keys(panelData).length > 0) {
            Object.keys(panelData).forEach(id => {
                newSelectedRows[id] = isChecked;
            });
        }
        
        setSelectedRows(newSelectedRows);
    };

    const handleSelectRow = (id) => {
        setSelectedRows(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    // Expose fetchData to parent
    React.useImperativeHandle(ref, () => ({
        fetchData
    }));

    return (
        <div>
            <Table bordered striped responsive>
                <thead>
                    <tr>
                        {isAdmin && (
                        <th>
                            <Input
                                type="checkbox"
                                onChange={handleSelectAll}
                                checked={Object.values(selectedRows).every(Boolean) && Object.keys(selectedRows).length > 0}
                            />
                        </th>
                        )}
                        <th>Interface ID</th>
                        <th>Listen Port</th>
                        <th>Passthrough Server ID</th>
                        <th>Passthrough Interface</th>
                        <th>Server On</th>
                        {isAdmin && (
                        <th>
                            <div className="d-flex">
                                <Button
                                    style={{ ...buttonStyles.base, ...buttonStyles.saveButton }}
                                    onClick={handleSave}
                                    disabled={saving}
                                    id="saveAllBtn"
                                >
                                    {saving ? <Spinner size="sm" style={iconStyles.spinner} /> : <i className="ri-save-line d-flex" style={iconStyles.base} />}
                                </Button>
                                <UncontrolledTooltip target="saveAllBtn">
                                    Save all configuration changes
                                </UncontrolledTooltip>
                            </div>
                        </th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="7" className="text-center">
                                <Spinner color="primary" />
                            </td>
                        </tr>
                    ) : !panelData || Object.keys(panelData).length === 0 ? (
                        <tr>
                            <td colSpan="7">
                                <NoDataFound />
                            </td>
                        </tr>
                    ) : (
                        Object.entries(panelData).map(([id, data]) => (
                            <tr key={id}>
                                {isAdmin && (
                                <td>
                                    <Input
                                        type="checkbox"
                                        checked={selectedRows[id] || false}
                                        onChange={() => handleSelectRow(id)}
                                    />
                                </td>
                                )}
                                <td>{id}</td>
                                <td>
                                    {selectedRows[id] ? (
                                        <>
                                            <Input
                                                type="number"
                                                value={editedValues[id]?.['Listen Port']}
                                                placeholder="0"
                                                onChange={(e) => handleInputChange(id, 'Listen Port', e.target.value)}
                                                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                                invalid={!!validationErrors[id]?.['Listen Port']}
                                            />
                                            <FormFeedback>{validationErrors[id]?.['Listen Port']}</FormFeedback>
                                        </>
                                    ) : (
                                        <span>{data['Listen Port']}</span>
                                    )}
                                </td>
                                <td>
                                    {selectedRows[id] ? (
                                        <>
                                            <Input
                                                type="number"
                                                value={editedValues[id]?.['Passthrough Server ID']}
                                                placeholder="0"
                                                onChange={(e) => handleInputChange(id, 'Passthrough Server ID', e.target.value)}
                                                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                                invalid={!!validationErrors[id]?.['Passthrough Server ID']}
                                            />
                                            <FormFeedback>{validationErrors[id]?.['Passthrough Server ID']}</FormFeedback>
                                        </>
                                    ) : (
                                        <span>{data['Passthrough Server ID']}</span>
                                    )}
                                </td>
                                <td>
                                    {selectedRows[id] ? (
                                        <Input
                                            type="text"
                                            value={editedValues[id]?.['Passthrough Intf']}
                                            placeholder=""
                                            onChange={(e) => handleInputChange(id, 'Passthrough Intf', e.target.value)}
                                        />
                                    ) : (
                                        <span>{data['Passthrough Intf']}</span>
                                    )}
                                </td>
                                <td>
                                    {selectedRows[id] ? (
                                        <Input
                                            type="select"
                                            value={editedValues[id]?.['Server On']?.toString()}
                                            onChange={(e) => handleInputChange(id, 'Server On', e.target.value)}
                                        >
                                            <option value="true">True</option>
                                            <option value="false">False</option>
                                        </Input>
                                    ) : (
                                        <span>{data['Server On'].toString()}</span>
                                    )}
                                </td>
                                {isAdmin && (
                                <td>
                                    <div className="d-flex gap-2">
                                        <Button
                                            style={{ ...buttonStyles.base, ...buttonStyles.resetButton }}
                                            onClick={() => handleRevert(id)}
                                            id={`revert-${id}`}
                                            disabled={!modifiedFields[id] || Object.keys(modifiedFields[id] || {}).length === 0}
                                        >
                                            <i className="ri-refresh-line" style={iconStyles.base} />
                                        </Button>
                                        <UncontrolledTooltip target={`revert-${id}`}>
                                            Revert changes for this interface
                                        </UncontrolledTooltip>

                                        {/* <Button
                                            style={{ ...buttonStyles.base, ...snmpInformsStyles.deleteButton }}
                                            onClick={() => handleDelete(id)}
                                            disabled={deletingRows[id]}
                                            id={`delete-${id}`}
                                        >
                                            {deletingRows[id] ?
                                                <Spinner size="sm" style={iconStyles.spinner} /> :
                                                <i className="ri-delete-bin-line" style={iconStyles.base} />
                                            }
                                        </Button>
                                        <UncontrolledTooltip target={`delete-${id}`}>
                                            Delete configuration
                                        </UncontrolledTooltip> */}
                                    </div>
                                </td>
                                )}
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>
        </div>
    );
});

TCP_ENCAP_PanelConf.displayName = 'TCP_ENCAP_PanelConf';

export default TCP_ENCAP_PanelConf;