import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Spinner, Input, Button, Row, Col } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_IP_REASSEMBLY_STATS, CLEAR_IP_REASSEMBLY_STATS } from '../../../../../helpers/url_helper';
import { toast  } from 'react-toastify';

const IPReass = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRows, setSelectedRows] = useState([]);
    const [clearingStats, setClearingStats] = useState(false);
    const deviceId = useParams().id;

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_IP_REASSEMBLY_STATS, {
                deviceId: deviceId
            });
            setData(response);
            setLoading(false);
        } catch (err) {
            setError(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleRowSelect = (key) => {
        setSelectedRows(prev => {
            if (prev.includes(key)) {
                return prev.filter(item => item !== key);
            } else {
                return [...prev, key];
            }
        });
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allKeys = Object.keys(data || {});
            setSelectedRows(allKeys);
        } else {
            setSelectedRows([]);
        }
    };

    const clearStats = async () => {
        setClearingStats(true);
        try {
            const payload = {
                deviceId: deviceId,
                "isUpdate": true,
            };
            selectedRows.forEach(field => {
                payload[field] = 0;
            });

            const response = await axios.post(CLEAR_IP_REASSEMBLY_STATS, payload);
            if (response?.statusCode === 200) {
                if (selectedRows.length === Object.keys(data).length) {
                    toast.success('All stats cleared successfully', { toastId: 'clear-all-success', pauseOnFocusLoss: false });
                } else {
                    toast.success(`Stats cleared for: ${selectedRows.join(', ')}`, { toastId: 'clear-selected-success', pauseOnFocusLoss: false });
                }
                await fetchData();
                setSelectedRows([]);
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to clear stats';
                toast.error(errorMessage, { toastId: 'clear-stats-error', pauseOnFocusLoss: false });
            }
        } catch (err) {
            toast.error('Failed to clear stats', { toastId: 'clear-stats-error', pauseOnFocusLoss: false });
        } finally {
            setClearingStats(false);
        }
    };

    if (loading) {
        return <div className="text-center"><Spinner color="primary" /></div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (!data || Object.keys(data).length === 0) {
        return <div>No data available</div>;
    }

    const filteredData = Object.entries(data).filter(([key, value]) =>
        key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <Row className="mb-3">
                <Col md={6}>
                    <Input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </Col>
                <Col md={6} className="text-end">
                    <Button color="primary" className="me-2" onClick={fetchData}>
                        <i className="ri-refresh-line"></i>
                    </Button>
                    <Button 
                        color="danger" 
                        onClick={clearStats} 
                        disabled={selectedRows.length === 0 || clearingStats}
                    >
                        {clearingStats ? (
                            <Spinner size="sm" />
                        ) : (
                            <i className="ri-eraser-line"></i>
                        )}
                    </Button>
                </Col>
            </Row>

            <div style={{ height: '390px', overflowY: 'auto' }}>
                <Table bordered hover>
                    <thead>
                        <tr>
                            <th style={{width: '50px'}} className="text-center">
                                <Input
                                    type="checkbox"
                                    onChange={handleSelectAll}
                                    checked={selectedRows.length === Object.keys(data).length}
                                />
                            </th>
                            <th>Field</th>
                            <th>Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map(([key, value]) => (
                            <tr key={key}>
                                <td className="text-center">
                                    <Input
                                        type="checkbox"
                                        checked={selectedRows.includes(key)}
                                        onChange={() => handleRowSelect(key)}
                                    />
                                </td>
                                <td>{key}</td>
                                <td>{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export default IPReass;
