import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Form, FormFeedback, Input, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_CONFIG_DATA, UPDATE_HTTP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const HTTPConfig = forwardRef((props, ref) => {
    const deviceId = useParams().id;
    const defaultValues = {
        "Decode Http2 Enable": "0",
        "Decode Http Enable": "1", 
        "Http Body Slice Bytes": "10240"
    };

    const [httpConfig, setHttpConfig] = useState({
        "Decode Http2 Enable": "0",
        "Decode Http Enable": "0",
        "Http Body Slice Bytes": ""
    });
    const [originalResponse, setOriginalResponse] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [modifiedFields, setModifiedFields] = useState({});
    const [errors, setErrors] = useState({});

    const validateField = (key, value) => {
        if (key === "Http Body Slice Bytes") {
            const numValue = parseInt(value);
            if (isNaN(numValue) || numValue < 0 || numValue > Math.pow(2, 32) - 1) {
                return "Value must be between 0 and 4294967295";
            }
        }
        return "";
    };

    const fetchHttpConfig = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_CONFIG_DATA, {
                deviceId: deviceId
            });
            
            if (response) {
                setHttpConfig({
                    "Decode Http2 Enable": response["Decode Http2 Enable"]?.toString() || "0",
                    "Decode Http Enable": response["Decode Http Enable"]?.toString() || "0",
                    "Http Body Slice Bytes": response["Http Body Slice Bytes"]?.toString() || ""
                });
                setOriginalResponse(response);
                setHasChanges(false);
                setModifiedFields({});
            }
        } catch (error) {
            console.error('Error fetching HTTP config:', error);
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
        const error = validateField(key, value);
        setErrors(prev => ({
            ...prev,
            [key]: error
        }));

        const updatedConfig = {
            ...httpConfig,
            [key]: value
        };
        setHttpConfig(updatedConfig);
        checkForChanges(updatedConfig);
    };

    const handleSave = async () => {
        if (!hasChanges || Object.keys(errors).some(key => errors[key])) return;
        
        setIsSaving(true);
        try {
            const defaultedFields = [];
            const payload = {
                deviceId: deviceId,
                isUpdate: true,
                ...Object.entries(modifiedFields).reduce((acc, [key, value]) => {
                    if (!value && value !== 0) {
                        acc[key] = parseInt(defaultValues[key]);
                        defaultedFields.push(key);
                    } else {
                        acc[key] = parseInt(value);
                    }
                    return acc;
                }, {})
            };

            const response = await axios.post(UPDATE_HTTP_CONFIG_DATA, payload);

            if (response?.statusCode === 200) {
                if (defaultedFields.length > 0) {
                    toast.success(`${defaultedFields.join(', ')} updated with default values`, {
                        toastId: "default-values-update",
                        pauseOnFocusLoss: false
                    });
                } else {
                    toast.success(response?.message || "Configuration updated successfully", {
                        toastId: "update-success",
                        pauseOnFocusLoss: false
                    });
                }
                await fetchHttpConfig();
            } else {
                console.log('response', response);
                toast.error(response?.error || "Internal Server Error", {
                    toastId: "update-error",
                    pauseOnFocusLoss: false
                });
                await fetchHttpConfig();
            }
        } catch (error) {
            const errorMessage = error || "Error saving configuration";
            toast.error(errorMessage, {
                toastId: "save-error", 
                pauseOnFocusLoss: false
            });
            await fetchHttpConfig();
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

    return (
        <div className="config-form">
            {isLoading ? (
                <Loader />
            ) : (
                <Form>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '20px',
                        justifyContent: 'center'
                    }}>
                        {["Decode Http2 Enable", "Decode Http Enable"].map((key) => (
                            <div key={key} style={{
                                padding: '8px 16px',
                                background: '#fff',
                                borderRadius: '6px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '20px',
                                height: '40px',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                flex: '1',
                                minWidth: '300px',
                                maxWidth: '400px'
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    color: '#333',
                                    fontWeight: '500'
                                }}>
                                    {key}
                                </span>
                                <div className="form-check form-switch">
                                    {isSaving ? (
                                        <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                    ) : (
                                        <Input
                                            type="switch"
                                            className="form-check-input"
                                            checked={httpConfig[key] === "1"}
                                            onChange={(e) => handleInputChange(key, e.target.checked ? "1" : "0")}
                                            disabled={isSaving}
                                            style={{
                                                width: '40px',
                                                height: '20px',
                                                cursor: isSaving ? 'not-allowed' : 'pointer',
                                                margin: 0
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        ))}
    
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '20px',
                            height: '40px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                            flex: '1',
                            minWidth: '300px',
                            maxWidth: '400px'
                        }}>
                            <span style={{
                                fontSize: '14px',
                                color: '#333',
                                fontWeight: '500'
                            }}>
                                Http Body Slice Bytes
                            </span>
                            <div>
                                {isSaving ? (
                                    <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                ) : (
                                    <Input
                                        type="number"
                                        className={`form-control ${errors["Http Body Slice Bytes"] ? 'is-invalid' : ''}`}
                                        value={httpConfig["Http Body Slice Bytes"]}
                                        placeholder={`Default: ${defaultValues["Http Body Slice Bytes"]}`}
                                        onChange={(e) => handleInputChange("Http Body Slice Bytes", e.target.value)}
                                        onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                                        disabled={isSaving}
                                        min={0}
                                        max={Math.pow(2, 32) - 1}
                                        style={{ width: '150px' }}
                                    />
                                )}
                                {errors["Http Body Slice Bytes"] && (
                                    <FormFeedback>{errors["Http Body Slice Bytes"]}</FormFeedback>
                                )}
                            </div>
                        </div>
                    </div>
                </Form>
            )}
        </div>
    );
});

HTTPConfig.displayName = 'HTTPConfig';

export default HTTPConfig;
