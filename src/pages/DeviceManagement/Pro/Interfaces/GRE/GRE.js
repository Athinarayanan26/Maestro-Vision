import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Input, Button, Spinner, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_GRE_CONFIG_DATA, UPDATE_GRE_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const GRE = () => {
    const deviceId = useParams().id;
    const [greConfig, setGreConfig] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [originalConfig, setOriginalConfig] = useState({});

    useEffect(() => {
        fetchGreConfig();
    }, []);

    const fetchGreConfig = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GRE_CONFIG_DATA, {
                deviceId: deviceId
            });
            setGreConfig(response);
            setOriginalConfig(response); // Store original config for comparison
            setIsLoading(false);
            setHasChanges(false);
        } catch (error) {
            console.error('Error fetching GRE config:', error);
            setIsLoading(false);
        }
    };

    const handleInputChange = (key, value) => {
        const newValue = value ? 1 : 0;
        setGreConfig(prevConfig => ({
            ...prevConfig,
            [key]: newValue
        }));
        setHasChanges(true);
    };

    const handleSaveAll = async () => {
        setIsSaving(true);
        try {
            const response = await axios.post(UPDATE_GRE_CONFIG_DATA, {
                isUpdate: true,
                deviceId: deviceId,
                "Gre Ppp Eth Enable": greConfig["Gre Ppp Eth Enable"],
            });

            if (response?.statusCode === 200) {
                toast.success("Changes saved successfully", { toastId: 'save-success', pauseOnFocusLoss: false });
                await fetchGreConfig();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || "Failed to save changes";
                toast.error(errorMessage, { toastId: 'save-error', pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error saving GRE config:', error);
            toast.error("Failed to save changes", { toastId: 'save-error', pauseOnFocusLoss: false });
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancelAll = () => {
        setGreConfig(originalConfig);
        setHasChanges(false);
    };

    if (isLoading) {
        return (
            <div className="d-flex justify-content-center p-4">
                <Spinner color="primary" />
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="row g-3 mb-4">
                {Object.entries(greConfig).map(([key, value]) => (
                    <div key={key} className="col-md-6">
                        <div style={{
                            padding: '8px 16px',
                            background: '#fff',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            height: '100%'
                        }}>
                            <span style={{ 
                                fontSize: '14px', 
                                color: '#333',
                                fontWeight: '500' 
                            }}>
                                {key}
                            </span>
                            <div className="d-flex align-items-center gap-2">
                                <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={value === 1}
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
                                  
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {hasChanges && (
                <div className="d-flex justify-content-end gap-2 mt-4">
                    <Button 
                        id="saveAllBtn"
                        onClick={handleSaveAll}
                        disabled={isSaving}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: '#e6fff0',
                            border: '1px solid #10b981',
                            color: '#10b981',
                            fontSize: '13px',
                            fontWeight: '500'
                        }}
                    >
                        {isSaving ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <>
                                <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                <span>Save </span>
                            </>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="saveAllBtn">
                        Save All Changes
                    </UncontrolledTooltip>

                    <Button 
                        id="cancelAllBtn"
                        onClick={handleCancelAll}
                        disabled={isSaving}
                        style={{
                            height: '28px',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            borderRadius: '4px',
                            background: '#ffe6e6',
                            border: '1px solid #ef4444',
                            color: '#ef4444',
                            fontSize: '13px',
                            fontWeight: '500'
                        }}
                    >
                        <i className="ri-close-line" style={{ fontSize: '14px' }}></i>
                        <span>Cancel </span>
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="cancelAllBtn">
                        Cancel All Changes
                    </UncontrolledTooltip>
                </div>
            )}
        </div>
    );
};

export default GRE;