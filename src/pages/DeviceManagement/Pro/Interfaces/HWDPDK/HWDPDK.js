import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, InputGroup, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_HWDPDK_STATS } from '../../../../../helpers/url_helper';
import { buttonStyles } from '../../CommonStyle';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';

const HWDPDK = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const [clearLoading, setClearLoading] = useState(false);
    const { id: deviceId } = useParams();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_HWDPDK_STATS, {
                deviceId: deviceId
            });
            setData(response);
            setLoading(false);
        } catch (err) {
            setError('Error fetching data');
            setLoading(false);
        }
    };

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    const getSortedData = (data) => {
        if (!sortConfig.key) return data;

        return [...data].sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
        });
    };

    const handleClear = async (id, stats) => {
        try {
            setClearLoading(true);
            const payload = {
                deviceId: deviceId,
                isUpdate: true
            };

            // Add all fields for the given id to payload with value 0
            Object.keys(stats).forEach(field => {
                payload[`${id}/${field}`] = 0;
            });
            
            const response = await axios.post(GET_HWDPDK_STATS, payload);
            
            if (response?.statusCode === 200) {
                toast.success("Statistics cleared successfully", {
                    toastId: "clear-stats-success",
                    pauseOnFocusLoss: false
                });
                await fetchData();
            } else {
                toast.error(response?.message || "Failed to clear statistics", {
                    toastId: "clear-stats-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (err) {
            toast.error("Error clearing statistics", {
                toastId: "clear-stats-error",
                pauseOnFocusLoss: false
            });
            console.error('Error clearing stats:', err);
        } finally {
            setClearLoading(false);
        }
    };

    const renderTable = (title, data) => {
        const filteredData = Object.entries(data).filter(([key]) =>
            key.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const sortedData = getSortedData(filteredData);

        return (
            <div className="mb-4">
                <h3>{title}</h3>
                <Table striped bordered hover responsive>
                    <tbody>
                        <tr>
                            {sortedData.map(([key, _], index) => (
                                <td key={index}>{key}</td>
                            ))}
                        </tr>
                        <tr>
                            {sortedData.map(([_, value], index) => (
                                <td key={index}>{value}</td>
                            ))}
                        </tr>
                    </tbody>
                </Table>
            </div>
        );
    };

    const renderDpdkPortStat = (data) => {
        if (!data?.Id) return null;

        const headers = Object.keys(Object.values(data.Id)[0]);

        return (
            <div className="mb-4">
                <h3>DPDK Port Statistics</h3>
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>Interface ID</th>
                            {headers.map((header, index) => (
                                <th key={index}>{header}</th>
                            ))}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(data.Id).map(([id, stats]) => (
                            <tr key={id}>
                                <td>{id}</td>
                                {headers.map((header, index) => (
                                    <td key={index}>{stats[header]}</td>
                                ))}
                                <td>
                                    <button
                                        id="clear-dpdk-stats"
                                        style={{...buttonStyles.iconButton, ...buttonStyles.resetButton}}
                                        onClick={() => handleClear(id, stats)}
                                        disabled={clearLoading}
                                    >
                                        {clearLoading ? <Spinner size="sm" /> : <RiDeleteBin6Line />}
                                    </button>
                                    <UncontrolledTooltip
                                        placement="top"
                                        target="clear-dpdk-stats"
                                    >
                                        Clear All Statistics
                                    </UncontrolledTooltip>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        );
    };

    if (loading) return <Spinner animation="border" />;
    if (error) return <div>Error: {error}</div>;
    if (!data) return <div>No data available</div>;

    return (
        <div>
            {renderTable('Core Rss Stat', data['Core Rss Stat'])}
            {renderDpdkPortStat(data['Dpdk Port Stat'])}
        </div>
    );
};

export default HWDPDK;
