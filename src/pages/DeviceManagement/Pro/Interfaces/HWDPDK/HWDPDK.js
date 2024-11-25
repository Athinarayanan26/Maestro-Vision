import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, InputGroup, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_HWDPDK_STATS } from '../../../../../helpers/url_helper';
import { buttonStyles, syslogStyles } from '../../CommonStyle';
import { RiDeleteBin6Line, RiRefreshLine } from 'react-icons/ri';
import { UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';

const HWDPDK = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const [clearLoading, setClearLoading] = useState(false);
    const [refreshLoading, setRefreshLoading] = useState(false);
    const { id: deviceId } = useParams();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setRefreshLoading(true);
            const response = await axios.post(GET_HWDPDK_STATS, {
                deviceId: deviceId
            });
            setData(response);
            setLoading(false);
        } catch (err) {
            setError('Error fetching data');
            setLoading(false);
        } finally {
            setRefreshLoading(false);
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
        if (!data || Object.keys(data).length === 0) return null;

        const filteredData = Object.entries(data).filter(([key]) =>
            key.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const sortedData = getSortedData(filteredData);

        return (
            <div className="mb-4">
                <h4>{title}</h4>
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
        if (!data?.Id || Object.keys(data.Id).length === 0) return null;

        const headers = Object.keys(Object.values(data.Id)[0]);

        return (
            <div className="mb-4">
                <h4>DPDK Port Statistics</h4>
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
                                        {clearLoading ? <Spinner size="sm" /> : <i className="ri-eraser-line" />}   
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

    return (
        <div style={syslogStyles.container}>
            <div style={syslogStyles.toolbar}>
                <button
                    id="refreshBtn"
                    style={syslogStyles.refreshButton}
                    onClick={fetchData}
                    disabled={refreshLoading}
                >
                    {refreshLoading ? (
                        <div style={syslogStyles.spinner} className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    ) : (
                        <RiRefreshLine style={syslogStyles.icon} />
                    )}
                </button>
                <UncontrolledTooltip placement="top" target="refreshBtn">
                    Refresh
                </UncontrolledTooltip>
            </div>

            {(!data || (Object.keys(data).length === 0)) ? (
                <NoDataFound />
            ) : (
                <>
                    {renderTable('Core Rss Stat', data['Core Rss Stat'])}
                    {renderDpdkPortStat(data['Dpdk Port Stat'])}
                </>
            )}
        </div>
    );
};

export default HWDPDK;
