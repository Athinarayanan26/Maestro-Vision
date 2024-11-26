import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Card, CardBody, Spinner, Button, Input, UncontrolledTooltip } from "reactstrap";
import { GET_NOS_INFORMATION } from "../../../../helpers/url_helper";
import { toast } from 'react-toastify';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const NOSInformation = () => {
    const { isAdmin } = useDeviceManagement();
    const [nosData, setNosData] = useState({});
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const deviceIpAddress = useParams().id;

    const fetchNOSData = async () => {
        try {
            const response = await axios.post(GET_NOS_INFORMATION, {
                deviceId: deviceIpAddress
            });
            setNosData(response);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching NOS data:", error);
            setLoading(false);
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

    if (loading) {
        return (
            <div className="text-center p-3">
                <Spinner color="primary" />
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
                        <span className="fw-bold">{nosData?.ADP?.["Auto Startup"] || "-"}</span>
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
                        <span className="fw-bold">{nosData?.ADP?.Status || "-"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NOSInformation;