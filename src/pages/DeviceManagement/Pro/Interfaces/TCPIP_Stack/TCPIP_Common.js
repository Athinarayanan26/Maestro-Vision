import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_COMMON_CONFIG } from '../../../../../helpers/url_helper';
import { Placeholder, Spinner } from 'reactstrap';

const TCPIP_Common = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCPIP_STACK_COMMON_CONFIG, {
                    deviceId: deviceId
                });
                setServiceData(response);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setError(error);
                setLoading(false);
            }
        };

        fetchData();
    }, [deviceId]);

    const highlightText = (text) => {
        if (!searchTerm) return text;
        const parts = text.toString().split(new RegExp(`(${searchTerm})`, 'gi'));
        return parts.map((part, index) => 
            part.toLowerCase() === searchTerm.toLowerCase() ? 
            <span key={index} style={{ backgroundColor: 'yellow' }}>{part}</span> : part
        );
    };

    if (loading) return (
        <div className="d-flex justify-content-center p-4">
            <Spinner color="primary" />
        </div>
    );

    if (!serviceData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    const filteredData = Object.entries(serviceData).filter(([key, value]) => 
        !searchTerm || 
        key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-3">
            <div style={{
                padding: '16px',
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
                    {filteredData.map(([key, value]) => (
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
                                    {highlightText(key)}
                                </span>
                                <span style={{ 
                                    fontSize: '14px',
                                    color: '#666'
                                }}>
                                    {value === null || value === undefined ? 'N/A' : 
                                     Array.isArray(value) ? highlightText(value.join(', ')) : 
                                     highlightText(value.toString())}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TCPIP_Common;