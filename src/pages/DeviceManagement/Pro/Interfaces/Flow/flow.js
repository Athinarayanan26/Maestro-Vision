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

const Flow = () => {
    const deviceId = useParams().id;
    const [flowConfig, setFlowConfig] = useState({});
    const [editedValues, setEditedValues] = useState({});
    const [modifiedFields, setModifiedFields] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const fetchFlowConfig = async () => {
        try {
            const response = await axios.post(GET_FLOW_CONFIG_DATA, {
                deviceId: deviceId
            });
            
            const formattedConfig = {
                "Only Outer Stat Enable": response["Only Outer Stat Enable"],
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

        // Only track fields that have been modified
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

            // Convert string values back to appropriate types before sending
            const convertedFields = {};
            for (const [key, value] of Object.entries(modifiedFields)) {
                if (key === "Only Outer Stat Enable") {
                    convertedFields[key] = parseInt(value);
                } else if (key === "Tcp Flow Enable") {
                    convertedFields[key] = parseInt(value);
                }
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
                const errorMessage = response?.message || 'Update failed';
                toast.error(errorMessage, {
                    toastId: "update-all-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error("Error updating flow config:", error);
            toast.error("Failed to update configuration", {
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

    const hasChanges = Object.keys(modifiedFields).length > 0;

    return (
        <React.Fragment>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <Button 
                    color="success" 
                    size="sm" 
                    onClick={handleSubmitAll} 
                    disabled={isSaving || !hasChanges}
                    id="saveAllBtn"
                >
                    {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
                </Button>
                <UncontrolledTooltip target="saveAllBtn">
                    Save Changes
                </UncontrolledTooltip>
            </div>
            <Table bordered hover>
                <thead>
                    <tr>
                        <th style={{ textAlign: "center" }}>Parameter</th>
                        <th style={{ textAlign: "center" }}>Value</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(flowConfig).sort((a, b) => a[0].localeCompare(b[0])).map(([key], index) => (
                        <tr key={key}>
                            <td style={{ textAlign: "center" }}>{key}</td>
                            <td style={{ textAlign: "center" }}>
                                <Input
                                    type="text"
                                    value={editedValues[key] || ''}
                                    onChange={(e) => handleInputChange(key, e.target.value)}
                                    disabled={isSaving}
                                    onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </React.Fragment>
    );
};

export default Flow;
