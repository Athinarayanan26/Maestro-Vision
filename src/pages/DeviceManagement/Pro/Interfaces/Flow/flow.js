import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Table,
    Button,
    Input,
    Spinner,
    UncontrolledTooltip
} from "reactstrap";
import { GET_FLOW_CONFIG_DATA, UPDATE_FLOW_CONFIG_DATA } from "../../../../../helpers/url_helper";
import Loader from "../../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import NoDataFound from "../../NoData";

const Flow = () => {
    const deviceId = useParams().id;
    const [flowConfig, setFlowConfig] = useState({});
    const [editedValues, setEditedValues] = useState({});
    const [modifiedFields, setModifiedFields] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const fetchFlowConfig = async () => {
        try {
            setIsRefreshing(true);
            const response = await axios.post(GET_FLOW_CONFIG_DATA, {
                deviceId: deviceId
            });
            
            const formattedConfig = {
                "Only Outer Stat Enable": response["Only Outer Stat Enable"].toString(),
                "Tcp Flow Enable": response["Tcp Flow Enable"].toString()
            };
            
            setFlowConfig(formattedConfig);
            setEditedValues(formattedConfig);

        } catch (error) {
            console.error("Error fetching flow config:", error);
            toast.error("Failed to fetch configuration", {
                toastId: "fetch-error",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        fetchFlowConfig();
    }, [deviceId]);

    const handleInputChange = (key, value) => {
        setEditedValues(prev => ({
            ...prev,
            [key]: value
        }));

        if (value !== flowConfig[key]) {
            setModifiedFields(prev => ({
                ...prev,
                [key]: value
            }));
        } else {
            setModifiedFields(prev => {
                const newModified = { ...prev };
                delete newModified[key];
                return newModified;
            });
        }
    };

    const handleSubmitAll = async () => {
        try {
            setIsSaving(true);
            const convertedFields = {};
            for (const [key, value] of Object.entries(modifiedFields)) {
                convertedFields[key] = parseInt(value);
            }

            const payload = {
                deviceId: deviceId,
                isUpdate: true,
                ...convertedFields
            };

            const response = await axios.post(UPDATE_FLOW_CONFIG_DATA, payload);

            if (response?.statusCode === 200) {
                toast.success("Configuration updated successfully", {
                    toastId: "update-all-success",
                    pauseOnFocusLoss: false
                });
                await fetchFlowConfig();
                setModifiedFields({});
            } else {
                toast.error(response.message, { id: "update-all-error", pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error("Error updating flow config:", error);
            toast.error(error.message || "Failed to update configuration", {
                toastId: "update-all-error",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return <Loader />;
    }

    if (!flowConfig || Object.keys(flowConfig).length === 0) {
        return <NoDataFound />;
    }

    const hasChanges = Object.keys(modifiedFields).length > 0;

    const commonButtonStyle = {
        height: '28px',
        padding: '0 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        borderRadius: '4px',
        fontSize: '13px',
    };

    return (
        <React.Fragment>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '4px',
                padding: '4px 8px',
                background: '#fff',
                borderRadius: '6px',
                height: '40px',
                marginBottom: '1rem',
                marginTop: '0.5rem',
            }}>
                <Button
                    id="refreshButton"
                    onClick={fetchFlowConfig}
                    disabled={isRefreshing}
                    style={{
                        ...commonButtonStyle,
                        background: '#f0f7ff',
                        border: '1px solid #0d6efd',
                        color: '#0d6efd',
                    }}
                >
                    {isRefreshing ? (
                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                        <>
                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                        
                        </>
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="refreshButton">
                    Refresh 
                </UncontrolledTooltip>

                <Button
                    id="saveButton"
                    onClick={handleSubmitAll}
                    disabled={isSaving || !hasChanges}
                    style={{
                        ...commonButtonStyle,
                        background: '#e6fff0',
                        border: '1px solid #10b981',
                        color: '#10b981',
                        opacity: (isSaving || !hasChanges) ? 0.6 : 1
                    }}
                >
                    {isSaving ? (
                        <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                    ) : (
                        <>
                            <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                        
                        </>
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="saveButton">
                    Save 
                </UncontrolledTooltip>
            </div>
            <div className=" p-4">
            <div className="d-flex align-items-center gap-5" style={{ columnGap: "218rem" }}>
                {Object.entries(flowConfig).sort((a, b) => a[0].localeCompare(b[0])).map(([key]) => (
                    <div key={key} className="d-flex align-items-center gap-2" style={{ marginRight: '100px' }}>
                        <label className="form-label mb-0" style={{ minWidth: 'max-content' }}>
                            {key}:
                        </label>
                        <div className="form-check form-switch">
                            <Input
                                type="switch"
                                className="form-check-input"
                                checked={editedValues[key] !== undefined ? 
                                    parseInt(editedValues[key]) === 1 : 
                                    parseInt(flowConfig[key]) === 1}
                                onChange={(e) => handleInputChange(key, e.target.checked ? "1" : "0")}
                                disabled={isSaving}
                                style={{ 
                                    width: '40px', 
                                    height: '20px',
                                    cursor: 'pointer'
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
        </React.Fragment>
    );
};

export default Flow;