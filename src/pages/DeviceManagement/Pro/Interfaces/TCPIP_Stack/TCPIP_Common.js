import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_COMMON_CONFIG } from '../../../../../helpers/url_helper';
import { Spinner } from 'reactstrap';

const TCPIP_Common = React.forwardRef(function TCPIP_Common(props, ref) {
    const [serviceData, setServiceData] = useState({});
    const [loading, setLoading] = useState(false);
    const deviceId = useParams().id;

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_TCPIP_STACK_COMMON_CONFIG, {
                deviceId: deviceId
            });
            setServiceData(response || {});
        } catch (error) {
            console.error('Error fetching data:', error);
            setServiceData({});
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const commonFields = [
        { key: 'Feature On', type: 'boolean' },
        { key: 'Ip Max Cnt', type: 'number' },
        { key: 'Tcp Ulp List', type: 'array' }
    ];

    return (
        <div >
            <div style={{
                background: '#fff',
                borderRadius: '6px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
                <h6 className="mb-3" style={{ 
                    fontSize: '15px', 
                    color: '#333',
                    fontWeight: '600' 
                }}>
                    Common Configuration
                </h6>
                <div className="row g-3">
                    {commonFields.map(({ key, type }) => (
                        <div key={key} className="col-md-6">
                            <div className="d-flex align-items-center" style={{
                                padding: '8px 16px',
                                borderRadius: '6px',
                            }}>
                                <span style={{ 
                                    fontSize: '14px', 
                                    color: '#333',
                                    fontWeight: '500',
                                    minWidth: '200px'
                                }}>
                                    {key}
                                </span>
                                <span style={{ 
                                    fontSize: '14px',
                                    color: '#666'
                                }}>
                                    {!serviceData || serviceData[key] === undefined || serviceData[key] === null ? 'N/A' : 
                                     type === 'array' ? (Array.isArray(serviceData[key]) ? serviceData[key].join(', ') : 'N/A') : 
                                     serviceData[key].toString()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
});

TCPIP_Common.displayName = 'TCPIP_Common';

export default TCPIP_Common;