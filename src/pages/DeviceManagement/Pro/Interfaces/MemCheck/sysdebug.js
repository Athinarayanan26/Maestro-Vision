import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Table, Button, Spinner, UncontrolledTooltip, Input } from "reactstrap";
import Loader from "../../../../../Components/Common/Loader";
import { GET_SYSTEM_DEBUG_DATA } from "../../../../../helpers/url_helper";

const SysDebug = () => {
    document.title = "MV-NMS | System Debug";
    const [debugData, setDebugData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const { id: deviceId } = useParams();

    const fetchDebugData = async () => {
        try {
            const response = await axios.post(GET_SYSTEM_DEBUG_DATA, {
                deviceId: deviceId
            });
            setDebugData(response || {});
        } catch (error) {
            console.error("Error fetching system debug data:", error);
            setDebugData({});
        } finally {
            setIsLoading(false);
        }
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchDebugData();
        } catch (error) {
            console.error('Error refreshing debug data:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        fetchDebugData();
    }, [deviceId]);

    if (isLoading) {
        return <Loader />;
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
                alignItems: 'center'
            }}>
                <div className="col-md-12" style={{
                    maxWidth: '500px'
                }}>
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
                            Pre Tasks
                        </span>
                        {isLoading ? (
                            <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                        ) : (
                            <Input
                                type="text"
                                value={debugData?.["Pre Tasks"] !== null ? debugData?.["Pre Tasks"] : ''}
                                disabled
                                style={{
                                    width: '200px',
                                    fontSize: '14px',
                                    color: '#666'
                                }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SysDebug;