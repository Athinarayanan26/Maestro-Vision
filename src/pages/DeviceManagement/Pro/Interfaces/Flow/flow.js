import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Button,
    Input,
    Spinner,
    UncontrolledTooltip
} from "reactstrap";
import { GET_FLOW_CONFIG_DATA, UPDATE_FLOW_CONFIG_DATA } from "../../../../../helpers/url_helper";
import Loader from "../../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import NoDataFound from "../../NoData";
import { flowStyles } from "../../CommonStyle";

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

    return (
        <React.Fragment>
            <div style={flowStyles.buttonContainer}>
                <Button
                    id="refreshButton"
                    onClick={fetchFlowConfig}
                    disabled={isRefreshing}
                    style={{
                        ...flowStyles.button,
                        ...flowStyles.refreshButton
                    }}
                >
                    {isRefreshing ? (
                        <Spinner size="sm" style={flowStyles.spinner} />
                    ) : (
                        <i className="ri-refresh-line" style={flowStyles.buttonIcon}></i>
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
                        ...flowStyles.button,
                        ...flowStyles.saveButton,
                        ...(isSaving || !hasChanges ? flowStyles.disabledSaveButton : {})
                    }}
                >
                    {isSaving ? (
                        <Spinner size="sm" style={flowStyles.spinner} />
                    ) : (
                        <i className="ri-save-line" style={flowStyles.buttonIcon}></i>
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="saveButton">
                    Save 
                </UncontrolledTooltip>
            </div>
            <div className="p-4">
                <div className="d-flex align-items-center gap-5" style={flowStyles.switchesWrapper}>
                    {Object.entries(flowConfig).sort((a, b) => a[0].localeCompare(b[0])).map(([key]) => (
                        <div key={key} style={flowStyles.switchContainer}>
                            <label className="form-label mb-0" style={flowStyles.switchLabel}>
                                {key}:
                            </label>
                            <div className="form-check form-switch">
                                {isLoading || isRefreshing ? (
                                    <Spinner size="sm" />
                                ) : (
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={editedValues[key] !== undefined ? 
                                            parseInt(editedValues[key]) === 1 : 
                                            parseInt(flowConfig[key]) === 1}
                                        onChange={(e) => handleInputChange(key, e.target.checked ? "1" : "0")}
                                        disabled={isSaving}
                                       
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </React.Fragment>
    );
};

export default Flow;