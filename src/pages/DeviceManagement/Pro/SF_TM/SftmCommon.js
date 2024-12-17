import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Spinner, Input, Button, UncontrolledTooltip } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_SFTM_COMMON } from '../../../../helpers/url_helper';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const SftmCommon = forwardRef(({ showToast }, ref) => {
    const { isAdmin } = useDeviceManagement();
    const deviceId = useParams().id;
    const [sftmCommon, setSftmCommon] = useState({
        "Phy Port Cnt": "",
        "Tm Grp Cnt": "",
        "Feature On": false
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        fetchSftmCommon();
    }, []);

    const fetchSftmCommon = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_SFTM_COMMON, {
                deviceId: deviceId
            });
            setSftmCommon(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching SFTM common:', error);
            setIsLoading(false);
        }
    };

    useImperativeHandle(ref, () => ({
        handleRefresh: async () => {
            setIsRefreshing(true);
            try {
                await fetchSftmCommon();
            } catch (error) {
                console.error('Error refreshing SFTM common:', error);
            } finally {
                setIsRefreshing(false);
            }
        }
    }));

    return (
        <div className="row g-3 mb-4" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        }}>
            {Object.entries(sftmCommon).map(([key, value], index) => (
                <div key={key} className="col-md-4" style={{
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
                        borderLeft: index !== 0 ? '1px solid #dee2e6' : 'none',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}>
                        <span style={{
                            fontSize: '14px',
                            color: '#333',
                            fontWeight: '500'
                        }}>
                            {key}
                        </span>
                        {isLoading ? (
                            <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                        ) : (
                            typeof value === 'boolean' ? (
                                <div className="form-check form-switch d-flex align-items-center" style={{ margin: 0 }}>
                                    <Input
                                        type="switch"
                                        className="form-check-input"
                                        checked={value}
                                        disabled={true}
                                        style={{
                                            width: '40px',
                                            height: '20px',
                                            cursor: 'not-allowed',
                                            marginBottom: 0,
                                            marginTop: 0
                                        }}
                                    />
                                </div>
                            ) : (
                                <span style={{
                                    fontSize: '14px',
                                    color: '#666',
                                    fontWeight: '400'
                                }}>
                                    {value}
                                </span>
                            )
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
});

SftmCommon.displayName = 'SftmCommon';
export default SftmCommon;
