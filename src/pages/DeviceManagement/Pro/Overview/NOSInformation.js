import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Spinner, Button, Input, UncontrolledTooltip } from "reactstrap";
import { GET_NOS_INFORMATION } from "../../../../helpers/url_helper";
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const NOSInformation = () => {
    const [nosData, setNosData] = useState({});
    const [isRefreshing, setIsRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;

    const fetchNOSData = async () => {
        setIsRefreshing(true);
        try {
            const response = await axios.post(GET_NOS_INFORMATION, {
                deviceId: deviceIpAddress
            });
            setNosData(response);
            setIsRefreshing(false);
        } catch (error) {
            console.error("Error fetching NOS data:", error);
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        fetchNOSData();
    }, [deviceIpAddress]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchNOSData();
        } catch (error) {
            console.error('Error refreshing NOS data:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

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
                        }}>Auto Startup:</span>
                        {isRefreshing ? (
                            <div style={{ maxWidth: '200px', display: 'flex', justifyContent: 'center' }}>
                                <Spinner size="sm" color="primary" />
                            </div>
                        ) : (
                            <Input
                                type="text"
                                value={nosData?.Auto_Startup || ""}
                                disabled
                                style={{
                                    maxWidth: '200px',
                                    backgroundColor: '#f8f9fa'
                                }}
                            />
                        )}
                    </div>
                </div>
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
                        borderLeft: '1px solid #dee2e6',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}>
                        <span style={{
                            fontSize: '14px',
                            color: '#333',
                            fontWeight: '500'
                        }}>Status:</span>
                        {isRefreshing ? (
                            <div style={{ maxWidth: '200px', display: 'flex', justifyContent: 'center' }}>
                                <Spinner size="sm" color="primary" />
                            </div>
                        ) : (
                            <Input
                                type="text"
                                value={nosData?.Status || ""}
                                disabled
                                style={{
                                    maxWidth: '200px',
                                    backgroundColor: '#f8f9fa'
                                }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NOSInformation;