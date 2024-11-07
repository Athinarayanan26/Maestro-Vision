import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Form } from 'react-bootstrap';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_CONFIG_DATA, UPDATE_HTTP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const HTTPConfig = forwardRef((props, ref) => {
    const deviceId = useParams().id;
    const [httpConfig, setHttpConfig] = useState({});
    const [originalResponse, setOriginalResponse] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [modifiedFields, setModifiedFields] = useState({});

    const fetchHttpConfig = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_CONFIG_DATA, {
                deviceId: deviceId
            });
            
            if (response) {
                setHttpConfig(response);
                setOriginalResponse(response);
                setHasChanges(false);
                setModifiedFields({});
            }
        } catch (error) {
            console.error('Error fetching HTTP config:', error);
            toast.error("Error fetching HTTP config", {
                toastId: "fetch-error",
                pauseOnFocusLoss: false
            });
        }
        setIsLoading(false);
    };

    const checkForChanges = (updatedConfig) => {
        const changedFields = {};
        let hasAnyChange = false;

        Object.keys(updatedConfig).forEach(key => {
            if (updatedConfig[key] !== originalResponse[key]) {
                changedFields[key] = updatedConfig[key];
                hasAnyChange = true;
            }
        });

        setModifiedFields(changedFields);
        setHasChanges(hasAnyChange);
    };

    const handleInputChange = (key, value) => {
        const updatedConfig = {
            ...httpConfig,
            [key]: value
        };
        setHttpConfig(updatedConfig);
        checkForChanges(updatedConfig);
    };

    const handleSave = async () => {
        if (!hasChanges) return;
        
        setIsSaving(true);
        try {
            const payload = {
                deviceId: deviceId,
                isUpdate: true,
                ...Object.entries(modifiedFields).reduce((acc, [key, value]) => {
                    if (key === 'Decode Http2 Enable' || key === 'Decode Http Enable') {
                        acc[key] = parseInt(value);
                    } else {
                        acc[key] = value;
                    }
                    return acc;
                }, {})
            };

            const response = await axios.post(UPDATE_HTTP_CONFIG_DATA, payload);

            if (response?.statusCode === 200) {
                toast.success("Configuration updated successfully", {
                    toastId: "update-success",
                    pauseOnFocusLoss: false
                });
                await fetchHttpConfig();
            } else {
                toast.error(response?.message || "Update failed", {
                    toastId: "update-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error saving HTTP config:', error);
            toast.error("Error saving configuration", {
                toastId: "save-error",
                pauseOnFocusLoss: false
            });
        }
        setIsSaving(false);
    };

    useImperativeHandle(ref, () => ({
        fetchHttpConfig,
        handleSave,
        hasChanges: () => hasChanges
    }));

    useEffect(() => {
        fetchHttpConfig();
    }, []);

    if (isLoading) return <Loader />;

    return (
        <div className="table-responsive">
            <Table bordered hover>
                <tbody>
                    {Object.entries(httpConfig).sort().map(([key, value]) => (
                        <tr key={key}>
                            <td>{key}</td>
                            <td>
                                <Form.Control
                                    type="number"
                                    value={value}
                                    onChange={(e) => handleInputChange(key, e.target.value)}
                                    onFocus={(e) => e.target.addEventListener("wheel", function(e) { 
                                        e.preventDefault() 
                                    }, { passive: false })}
                                    disabled={isSaving}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
});

HTTPConfig.displayName = 'HTTPConfig';

export default HTTPConfig;
