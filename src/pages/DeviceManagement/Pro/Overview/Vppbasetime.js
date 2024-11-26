import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Spinner, UncontrolledTooltip, Input, FormFeedback } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { buttonStyles, iconStyles, layoutStyles } from '../CommonStyle';

const VppBasetime = () => {
    const [vppData, setVppData] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [syncTimes, setSyncTimes] = useState('');
    const [isInvalid, setIsInvalid] = useState(false);
    const deviceIpAddress = useParams().id;

    const fetchVppData = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/vppbasetime`, {
                deviceId: deviceIpAddress
            });
            setVppData(response);
            setSyncTimes(response?.["Sync Times"] || '');
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching VPP data:", error);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchVppData();
    }, [deviceIpAddress]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchVppData();
        } catch (error) {
            console.error('Error refreshing VPP data:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

    const handleSave = async () => {
        const toastId = toast.loading("Saving configuration...", {
            pauseOnFocusLoss: false
        });
        setIsSaving(true);
        try {
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/vppbasetime/update`, {
                deviceId: deviceIpAddress,
                syncTimes: parseInt(syncTimes)
            });

            if (response?.statusCode === 200) {
                toast.update(toastId, {
                    render: "Configuration saved successfully",
                    type: "success",
                    isLoading: false,
                    autoClose: 3000,
                    pauseOnFocusLoss: false
                });
            } else {
                toast.update(toastId, {
                    render: response?.message || "Failed to save configuration",
                    type: "error",
                    isLoading: false,
                    autoClose: 3000,
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.update(toastId, {
                render: "Failed to save configuration",
                type: "error",
                isLoading: false,
                autoClose: 3000,
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    const validateInput = (value) => {
        const num = parseInt(value);
        return !isNaN(num) && num >= 0 && num <= Math.pow(2, 32) - 1;
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        setSyncTimes(value);
        setIsInvalid(!validateInput(value));
    };

    return (
        <div className="p-2">
            <div style={layoutStyles.toolbar}>
                <Button
                    id="saveBtn"
                    onClick={handleSave}
                    disabled={isSaving || isInvalid}
                    style={{
                        ...buttonStyles.base,
                        ...buttonStyles.saveButton
                    }}
                >
                    {isSaving ? (
                        <Spinner size="sm" style={iconStyles.spinner} />
                    ) : (
                        <i className="ri-save-line" style={iconStyles.base}></i>
                    )}
                    
                </Button>
                <UncontrolledTooltip placement="bottom" target="saveBtn">
                    Save Configuration
                </UncontrolledTooltip>

                <Button
                    id="refreshBtn"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    style={{
                        ...buttonStyles.iconButton,
                        ...buttonStyles.refreshButton
                    }}
                >
                    {isRefreshing ? (
                        <Spinner size="sm" style={iconStyles.spinner} />
                    ) : (
                        <i className="ri-refresh-line" style={iconStyles.base}></i>
                    )}
                </Button>
                <UncontrolledTooltip placement="bottom" target="refreshBtn">
                    Refresh Configuration
                </UncontrolledTooltip>
            </div>

            <div className="row g-3 mb-4" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <div className="col-md-6" style={{ maxWidth: '500px' }}>
                    <div style={{
                        padding: '8px 16px',
                        background: '#fff',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        height: '100%',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}>
                        <span style={{
                            fontSize: '14px',
                            color: '#333',
                            fontWeight: '500'
                        }}>
                            Sync Times:
                        </span>
                        {isLoading ? (
                            <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                        ) : (
                            <Input
                                type="number"
                                value={syncTimes}
                                onChange={handleInputChange}
                                invalid={isInvalid}
                                style={{ width: '150px' }}
                                onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                            />
                        )}
                        <FormFeedback>Value must be between 0 and 4294967295</FormFeedback>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VppBasetime;
