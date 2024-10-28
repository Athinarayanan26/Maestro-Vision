import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Table,
    Button,
    Input,
    Spinner
} from "reactstrap";
import { GET_FLOW_CONFIG_DATA, UPDATE_FLOW_CONFIG_DATA } from "../../../../../helpers/url_helper";
import Loader from "../../../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
const Flow = () => {
    const deviceId = useParams().id;
    const [flowConfig, setFlowConfig] = useState({});
    const [editingFields, setEditingFields] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const fetchFlowConfig = async () => {
        try {
            const response = await axios.post(GET_FLOW_CONFIG_DATA, {
                deviceId: deviceId
            });
            setFlowConfig(response);

        } catch (error) {
            console.error("Error fetching flow config:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchFlowConfig();
    }, [deviceId]);

    const handleEdit = (key) => {
        setEditingFields(prev => ({
            ...prev,
            [key]: flowConfig[key]
        }));
    };

    const handleInputChange = (key, value) => {
        setEditingFields(prev => ({
            ...prev,
            [key]: value === '' ? 0 : parseInt(value)
        }));
    };

    const handleCancel = (key) => {
        setEditingFields(prev => {
            const newFields = { ...prev };
            delete newFields[key];
            return newFields;
        });
    };

    const handleCancelAll = () => {
        setEditingFields({});
    };

    const handleSubmitAll = async () => {
        try {
            setIsSaving(true);
            const payload = {
                deviceId: deviceId,
                isUpdate: true,
                ...Object.fromEntries(Object.entries(editingFields).map(([key, value]) => [key, value || 0]))
            };

            const response = await axios.post(UPDATE_FLOW_CONFIG_DATA, payload);

            if (response?.statusCode === 200) {
                toast.success("All fields updated successfully with default values where empty", {
                    toastId: "update-all-success",
                    pauseOnFocusLoss: false
                });
                await fetchFlowConfig();
                setEditingFields({});
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Update failed';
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

    const hasEditingFields = Object.keys(editingFields).length > 0;

    return (
        <React.Fragment>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                {hasEditingFields && (
                    <div>
                        <Button color="success" size="sm" onClick={handleSubmitAll} className="me-2" disabled={isSaving}>
                            {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
                        </Button>
                        <Button color="danger" size="sm" onClick={handleCancelAll} disabled={isSaving}>
                            <i className="ri-close-line" />
                        </Button>
                    </div>
                )}
            </div>
            <Table bordered>
                <tbody>
                    {Object.entries(flowConfig).sort((a, b) => a[0].localeCompare(b[0])).map(([key, value], index) => (
                        <tr key={key}>
                            <td style={{ textAlign: "center" }}>{`${key} (${index + 1} - ${value || 0})`}</td>
                            <td style={{ textAlign: "center" }}>
                                {key in editingFields ? (
                                    <Input
                                        type="number"
                                        value={editingFields[key]}
                                        onChange={(e) => handleInputChange(key, e.target.value)}
                                        disabled={isSaving}
                                        placeholder="Default: 0"
                                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                    />
                                ) : (
                                    value
                                )}
                            </td>
                            <td style={{ textAlign: "center" }}>
                                {key in editingFields ? (
                                    <Button color="danger" size="sm" onClick={() => handleCancel(key)} disabled={isSaving}>
                                        <i className="ri-close-line" />
                                    </Button>
                                ) : (
                                    <Button color="info" size="sm" onClick={() => handleEdit(key)} disabled={isSaving}>
                                        <i className="ri-edit-line" />
                                    </Button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </React.Fragment>
    );
};

export default Flow;
