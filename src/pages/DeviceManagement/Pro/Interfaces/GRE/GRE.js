import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Input, Button, Spinner, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_GRE_CONFIG_DATA, UPDATE_GRE_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';

const GRE = () => {
    const deviceId = useParams().id;
    const [greConfig, setGreConfig] = useState({}); 
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [originalConfig, setOriginalConfig] = useState({});
    const [isRefreshing, setIsRefreshing] = useState(false);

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

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchGreConfig();
        } catch (error) {
            console.error('Error refreshing GRE config:', error);
        } finally {
            setIsRefreshing(false);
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

    if (!greConfig || Object.keys(greConfig).length === 0) {
        return  (
            <div className="text-center p-4">
             <NoDataFound/>
            </div>
        );
    }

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
                    {/* Refresh Button */}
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
                {/* Save Button */}
             
                    <>
                        <Button
                            id="saveAllBtn"
                            onClick={handleSaveAll}
                            disabled={isSaving}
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
        

               

            
            </div>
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

        
        </div>
    );
};

export default GRE;