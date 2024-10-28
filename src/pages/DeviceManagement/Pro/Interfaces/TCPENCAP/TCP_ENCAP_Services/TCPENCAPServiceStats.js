import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_STATS, CLEAR_TCP_ENCAP_SERVICE_STATS } from '../../../../../../helpers/url_helper';
import { Table, Button, ButtonGroup, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';

const TCP_ENCAP_ServiceStats = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [chartType, setChartType] = useState('table');
    const [clearingStats, setClearingStats] = useState(false);
    const deviceId = useParams().id;

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCP_ENCAP_SERVICE_STATS, {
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

    const clearStats = async () => {
        setClearingStats(true);
        try {
            const response = await axios.post(CLEAR_TCP_ENCAP_SERVICE_STATS, {
                deviceId: deviceId
            });
            if (response?.statusCode === 200) {
                toast.success('Stats cleared successfully', { toastId: 'clear-stats-success', pauseOnFocusLoss: false });
                fetchData();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to clear stats';
                toast.error(errorMessage, { toastId: 'clear-stats-error', pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error clearing stats:', error);
            toast.error('Failed to clear stats', { toastId: 'clear-stats-error', pauseOnFocusLoss: false });
        } finally {
            setClearingStats(false);
        }
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <Spinner color="primary" />
        </div>
    );
    if (!serviceData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    const highlightText = (text) => {
        if (!searchTerm) return text;
        const parts = text.toString().split(new RegExp(`(${searchTerm})`, 'gi'));
        return parts.map((part, index) => 
            part.toLowerCase() === searchTerm.toLowerCase() ? 
            <span key={index} style={{ backgroundColor: 'yellow' }}>{part}</span> : part
        );
    };

    const renderCell = (value) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }
        return <span>{highlightText(value.toString())}</span>;
    };

    const renderNestedTable = (data, level = 0) => {
        if (!data || typeof data !== 'object') return renderCell(data);

        const headers = Object.keys(data);
        if (headers.length === 0) return null;

        // Check if the object has nested structure
        const hasNestedObjects = headers.some(key => typeof data[key] === 'object' && data[key] !== null);

        if (!hasNestedObjects) {
            // Render simple key-value pairs
            return (
                <tr>
                    {headers.map((key, index) => (
                        <td key={index}>{renderCell(data[key])}</td>
                    ))}
                </tr>
            );
        }

        return (
            <Table bordered style={{ marginLeft: `${level * 20}px` }}>
                <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1 }}>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {headers.map((key, rowIndex) => {
                        const value = data[key];
                        if (typeof value === 'object' && value !== null) {
                            return (
                                <tr key={rowIndex}>
                                    <td colSpan={headers.length}>
                                        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                            {renderNestedTable(value, level + 1)}
                                        </div>
                                    </td>
                                </tr>
                            );
                        }
                        return null;
                    })}
                </tbody>
            </Table>
        );
    };

    const renderTable = () => {
        if (!serviceData || !serviceData.Id) return null;

        return (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {renderNestedTable(serviceData)}
            </div>
        );
    };

    const renderChart = () => {
        return <div>Chart: {chartType}</div>;
    };

    return (
        <div>
            <div className="mb-3 d-flex justify-content-between align-items-center">
                <Button color="danger" onClick={clearStats} disabled={clearingStats}>
                    {clearingStats ? <Spinner size="sm" /> : 'Clear Stats'}
                </Button>
            </div>
            {renderTable()}
        </div>
    )
}

export default TCP_ENCAP_ServiceStats
