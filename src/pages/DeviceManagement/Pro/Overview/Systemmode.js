import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Spinner, UncontrolledTooltip } from 'reactstrap';
import { Form } from 'react-bootstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDeviceManagement } from '../../../DeviceManagement/Context/DeviceManagementContext';
import { buttonStyles } from "../CommonStyle";

const SystemMode = () => {
    const [modeData, setModeData] = useState(null);
    const [selectedMode, setSelectedMode] = useState('');
    const [currentMode, setCurrentMode] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;
    const { isAdmin } = useDeviceManagement();
    const systemModeOptions = ['license', 'single', 'cluster'];

    useEffect(() => {
        fetchModeData();
    }, [deviceIpAddress]);

    const fetchModeData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/mode`, {
                deviceId: deviceIpAddress
            });
            setModeData(response);
            setSelectedMode(response["System Mode"]);
            setCurrentMode(response["System Mode"]);
        } catch (error) {
            console.error("Error fetching mode data:", error);
        }
        setLoading(false);
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await fetchModeData();
        setIsRefreshing(false);
    };

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/setsysmode`, {
                deviceId: deviceIpAddress,
                isUpdate: false,
                "System Mode": selectedMode
            });

            if (response?.statusCode === 200) {
                toast.success("System mode updated successfully", {
                    toastId: "update-mode-success",
                    pauseOnFocusLoss: false
                });
                fetchModeData();
            } else {
                toast.error(response?.message || "Failed to update system mode", {
                    toastId: "update-mode-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error("Error updating system mode:", error);
            toast.error("Failed to update system mode", {
                toastId: "update-mode-error",
                pauseOnFocusLoss: false
            });
        }
        setIsLoading(false);
    };


    return (
        <div className="p-2">
            <div className="row g-3 mb-4" style={{
                display: 'flex',
            }}>
                <div >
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
                            System Mode: {loading ? (
                                <Spinner size="sm" style={{ width: '14px', height: '14px', marginLeft: '8px' }} />
                            ) : (
                                <span className="fw-bold">({currentMode})</span>
                            )}
                        </span>
                        <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                            {loading || isRefreshing ? (
                                <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                            ) : (
                                <Form.Select
                                    value={selectedMode}
                                    onChange={(e) => setSelectedMode(e.target.value)}
                                    style={{
                                        width: '120px',
                                        height: '32px',
                                        padding: '4px 8px',
                                        fontSize: '14px'
                                    }}
                                >
                                    {systemModeOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </Form.Select>
                            )}
                            <Button
                                id="refreshBtn"
                                onClick={handleRefresh}
                                disabled={isRefreshing}
                                style={{...buttonStyles.base, ...buttonStyles.refreshButton}}
                            >
                                {isRefreshing ? (
                                    <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                ) : (
                                    <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                                )}
                            </Button>
                            <UncontrolledTooltip placement="bottom" target="refreshBtn">
                                Refresh System Mode
                            </UncontrolledTooltip>
                            {isAdmin && (
                                <>
                                    <Button
                                        id="saveBtn"
                                        onClick={handleSave}
                                        disabled={isLoading || selectedMode === currentMode}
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
                                        {isLoading ? (
                                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                                        ) : (
                                            <i className="ri-save-line" style={{ fontSize: '14px' }}></i>
                                        )}
                                    </Button>
                                    <UncontrolledTooltip placement="bottom" target="saveBtn">
                                        Save System Mode
                                    </UncontrolledTooltip>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemMode;
