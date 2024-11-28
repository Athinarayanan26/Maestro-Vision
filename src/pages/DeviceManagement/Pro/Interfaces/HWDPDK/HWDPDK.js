import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_HWDPDK_STATS } from '../../../../../helpers/url_helper';
import { buttonStyles, syslogStyles } from '../../CommonStyle';
import { RiDeleteBin6Line, RiRefreshLine } from 'react-icons/ri';
import { UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const HWDPDK = () => {
    document.title = "MV NMS | HWDPDK";
    const { isAdmin } = useDeviceManagement();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [clearLoading, setClearLoading] = useState(false);
    const [refreshLoading, setRefreshLoading] = useState(false);
    const { id: deviceId } = useParams();

    const DPDK_HEADERS = [
        "Rx Error",
        "Rx Miss", 
        "Rx Octets",
        "Rx Packets",
        "Tx Error",
        "Tx Failed",
        "Tx Octets",
        "Tx Packets"
    ];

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

    const renderCoreRssStat = (data) => {
        if (!data) return null;

        const sortedEntries = Object.entries(data).sort((a, b) => {
            return parseInt(a[0]) - parseInt(b[0]);
        });

        return (
            <div className="mb-4">
                <h4>Core RSS Statistics</h4>
                <Table striped bordered hover responsive>
                    <tbody>
                        {!data || Object.keys(data).length === 0 ? (
                            <tr>
                                <td colSpan={sortedEntries.length + 1}>
                                    <NoDataFound />
                                </td>
                            </tr>
                        ) : (
                            <>
                                <tr>
                                    <th>Core ID</th>
                                    {sortedEntries.map(([coreId]) => (
                                        <td key={coreId}>{coreId}</td>
                                    ))}
                                </tr>
                                <tr>
                                    <th>RSS Value</th>
                                    {sortedEntries.map(([coreId, value]) => (
                                        <td key={coreId}>{value}</td>
                                    ))}
                                </tr>
                            </>
                        )}
                    </tbody>
                </Table>
            </div>
        );
    };

    const renderDpdkPortStat = (data) => {
        return (
            <div className="mb-4">
                <h4>DPDK Port Statistics</h4>
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>Interface ID</th>
                            {DPDK_HEADERS.map((header, index) => (
                                <th key={index}>{header}</th>
                            ))}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={DPDK_HEADERS.length + 2} className="text-center">
                                    <Spinner animation="border" />
                                </td>
                            </tr>
                        ) : !data?.['Dpdk Port Stat']?.Id ? (
                            <tr>
                                <td colSpan={DPDK_HEADERS.length + 2}>
                                    <NoDataFound />
                                </td>
                            </tr>
                        ) : (
                            Object.entries(data['Dpdk Port Stat'].Id).sort((a,b) => parseInt(a[0]) - parseInt(b[0])).map(([id, stats]) => (
                                <tr key={id}>
                                    <td>{id}</td>
                                    {DPDK_HEADERS.map((header, index) => (
                                        <td key={index}>{stats[header] || 0}</td>
                                    ))}
                                    {isAdmin && (
                                        
                                    <td>
                                        <button
                                            id={`clear-dpdk-stats-${id}`}
                                            style={{...buttonStyles.iconButton, ...buttonStyles.resetButton}}
                                            onClick={() => handleClear(id, stats)}
                                            disabled={clearLoading}
                                        >
                                            {clearLoading ? <Spinner size="sm" /> : <i className="ri-eraser-line" />}   
                                        </button>
                                        <UncontrolledTooltip
                                            placement="top"
                                            target={`clear-dpdk-stats-${id}`}
                                        >
                                            Clear All Statistics
                                        </UncontrolledTooltip>
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </Table>
            </div>
        );
    };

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

            {renderCoreRssStat(data?.['Core Rss Stat'])}
            {renderDpdkPortStat(data)}
        </div>
    );
};

export default HWDPDK;
