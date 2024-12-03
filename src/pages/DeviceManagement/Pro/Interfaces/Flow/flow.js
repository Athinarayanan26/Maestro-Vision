import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Button,
    Input,
    Spinner,
    UncontrolledTooltip
} from "reactstrap";
import { useDeviceManagement } from "../../../Context/DeviceManagementContext";
import { GET_FLOW_CONFIG_DATA, UPDATE_FLOW_CONFIG_DATA } from "../../../../../helpers/url_helper";
import { useParams } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';

const Flow = () => {
    const { isAdmin } = useDeviceManagement();
    const deviceId = useParams().id;
    const [flowConfig, setFlowConfig] = useState({
        "Only Outer Stat Enable": 0,
        "Tcp Flow Enable": 0
    });
    const [originalConfig, setOriginalConfig] = useState({});
    const [editingKeys, setEditingKeys] = useState(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [inputError, setInputError] = useState({});
    const [hasChanges, setHasChanges] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        fetchFlowConfig();
    }, []);

    const fetchFlowConfig = async () => {
        try {
            setIsLoading(true); 
            const response = await axios.post(GET_FLOW_CONFIG_DATA, {
                deviceId: deviceId
            });
            const configData = {
                "Only Outer Stat Enable": response["Only Outer Stat Enable"] || 0,
                "Tcp Flow Enable": response["Tcp Flow Enable"] || 0
            };
            setFlowConfig(configData);
            setOriginalConfig(configData);
            setIsLoading(false);
            setHasChanges(false);
            setEditingKeys(new Set()); // Reset editing state
            setInputError({}); // Reset any input errors
        } catch (error) {
            console.error('Error fetching Flow config:', error);
            setIsLoading(false);
            // Reset to initial state on error
            const initialData = {
                "Only Outer Stat Enable": 0,
                "Tcp Flow Enable": 0
            };
            setFlowConfig(initialData);
            setOriginalConfig(initialData);
            setEditingKeys(new Set());
            setInputError({});
            setHasChanges(false);
        }
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchFlowConfig(); // This will reset all states
        } catch (error) {
            console.error('Error refreshing Flow config:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

    const handleInputChange = (key, value) => {
        const newValue = value ? 1 : 0;
        setFlowConfig(prevConfig => ({
            ...prevConfig,
            [key]: newValue
        }));
        setHasChanges(originalConfig[key] !== newValue);
    };

    const handleSaveAll = async () => {
        setIsSaving(true);
        try {
            // Get only modified fields with non-empty values
            const modifiedFields = Object.keys(flowConfig).reduce((acc, key) => {
                if (flowConfig[key] !== originalConfig[key] && flowConfig[key] !== "") {
                    acc[key] = flowConfig[key];
                }
                return acc;
            }, {});

            // Only proceed if there are changes
            if (Object.keys(modifiedFields).length === 0) {
                toast.info("No changes to save", { toastId: 'no-changes', pauseOnFocusLoss: false });
                setIsSaving(false);
                return;
            }

            const response = await axios.post(UPDATE_FLOW_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                ...modifiedFields
            });

            if (response?.statusCode === 200) {
                setEditingKeys(new Set());
                toast.success("Changes saved successfully", { toastId: 'save-all-success', pauseOnFocusLoss: false });
                await fetchFlowConfig();
            } else {
                const errorMessage = response?.message || "Failed to save changes";
                toast.error(errorMessage, { toastId: 'save-all-error', pauseOnFocusLoss: false });
                await fetchFlowConfig();
            }
        } catch (error) {
            console.error('Error saving Flow config:', error);
            toast.error("Failed to save changes", { toastId: 'save-all-error', pauseOnFocusLoss: false });
            await fetchFlowConfig();
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="p-2">
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '4px',
                padding: '4px 8px',
                background: '#fff',
                borderRadius: '6px',
                height: '40px',
                marginBottom: '16px'
            }}>
                <Button
                    id="refreshBtn"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    style={{
                        width: '28px',
                        height: '28px',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        background: '#e6f3ff',
                        border: '1px solid #0d6efd',
                        color: '#0d6efd'
                    }}
                >
                    {isRefreshing ? (
                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                        <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="refreshBtn">
                    Refresh Configuration
                </UncontrolledTooltip>
                {isAdmin && (
                <>
                    <Button
                        id="saveAllBtn"
                        onClick={handleSaveAll}
                        disabled={isSaving || !hasChanges || Object.keys(inputError).some(key => !!inputError[key])}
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
                    <UncontrolledTooltip placement="bottom" target="saveAllBtn">
                        Save Changes
                    </UncontrolledTooltip>
                </>
                )}
            </div>

            <div className="row g-3 mb-4" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                {["Only Outer Stat Enable", "Tcp Flow Enable"].map((key, index) => (
                    <div key={key} className="col-md-6" style={{
                        maxWidth: '500px'
                    }}>
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            height: '100%',
                            borderLeft: index === 1 ? '1px solid #dee2e6' : 'none',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                {key}
                            </span>
                            <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                {isLoading ? (
                                    <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                ) : (
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={flowConfig[key] === 1}
                                        onChange={(e) => handleInputChange(key, e.target.checked)}
                                        disabled={isLoading || isSaving}
                                        style={{
                                            width: '40px',
                                            height: '20px',
                                            cursor: isLoading ? 'not-allowed' : 'pointer',
                                            marginBottom: 0,
                                            marginTop: 0
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Flow;