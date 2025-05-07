import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_PANEL_STATS, CLEAR_TCP_ENCAP_PANEL_STATS } from '../../../../../../helpers/url_helper';
import { Table, Button, UncontrolledTooltip, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import { buttonStyles, iconStyles } from '../../../CommonStyle';
import { snmpInformsStyles } from '../../../CommonStyle';
import NoDataFound from '../../../NoData';
import { useDeviceManagement } from '../../../../Context/DeviceManagementContext';
const TCP_ENCAP_PanelStats = React.forwardRef((props, ref) => {
    const { isAdmin } = useDeviceManagement();
    const [panelData, setPanelData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedRows, setExpandedRows] = useState({});
    const [clearingStats, setClearingStats] = useState({});
    const deviceId = useParams().id;

    // useEffect(() => {
    //     fetchData();
    // }, [deviceId]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_TCP_ENCAP_PANEL_STATS, {
                deviceId: deviceId
            });
            setPanelData(response?.Id);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const clearStats = async (id) => {
        setClearingStats(prev => ({ ...prev, [id]: true }));
        try {
            const response = await axios.delete(CLEAR_TCP_ENCAP_PANEL_STATS, {
                data: {
                    deviceId: deviceId,
                    id: id
                }
            });
            if (response?.statusCode === 200) {
                toast.success("Stats cleared successfully", {
                    toastId: `clear-stats-success-${id}`,
                    pauseOnFocusLoss: false
                });
                fetchData();
            } else {
                toast.error(response?.message || "Failed to clear stats", {
                    toastId: `clear-stats-error-${id}`,
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Failed to clear stats", {
                toastId: `clear-stats-error-${id}`,
                pauseOnFocusLoss: false
            });
        } finally {
            setClearingStats(prev => ({ ...prev, [id]: false }));
        }
    };

    const toggleRow = (id) => {
        setExpandedRows(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const splitArrayInHalf = (arr) => {
        const half = Math.ceil(arr.length / 2);
        return [arr.slice(0, half), arr.slice(half)];
    };

    // Expose fetchData to parent
    React.useImperativeHandle(ref, () => ({
        fetchData
    }));

    return (
        <div className="table-responsive">
            <Table className="align-middle mb-0" bordered>
                <thead>
                    <tr>
                        <th scope="col">Interface</th>
                        <th scope="col">Pkt Drop</th>
                        <th scope="col">Pkt Trans</th>
                        <th scope="col">Pkt Trans Bytes</th>
                        <th scope="col">Pre Status</th>
                        <th scope="col">Total Stream Cnt</th>
                        <th scope="col">Working Stream Cnt</th>
                        {isAdmin && (
                            <th scope="col">Actions</th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="8">
                                <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                                    <Spinner color="primary" />
                                </div>
                            </td>
                        </tr>
                    ) : !panelData || Object.keys(panelData).length === 0 ? (
                        <tr>
                            <td colSpan="8">
                                <NoDataFound />
                            </td>
                        </tr>
                    ) : (
                        Object.entries(panelData).map(([id, data]) => (
                            <React.Fragment key={id}>
                                <tr onClick={() => toggleRow(id)} style={{ cursor: 'pointer' }} id={`row-${id}`}>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <i className={`ri-arrow-${expandedRows[id] ? 'down' : 'right'}-s-line me-2`}></i>
                                            {id}
                                        </div>
                                    </td>
                                    <td>{data[0]["Pkt Drop"]}</td>
                                    <td>{data[0]["Pkt Trans"]}</td>
                                    <td>{data[0]["Pkt Trans Bytes"]}</td>
                                    <td>{data[0]["Pre Status"]}</td>
                                    <td>{data[0]["Total Stream Cnt"]}</td>
                                    <td>{data[0]["Working Stream Cnt"]}</td>
                                    {isAdmin && (
                                    <td>
                                        <Button
                                            style={{...buttonStyles.base, ...snmpInformsStyles.deleteButton}}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                clearStats(id);
                                            }}
                                            disabled={clearingStats[id]}
                                            id={`clearBtn-${id}`}
                                        >
                                            {clearingStats[id] ? 
                                                <Spinner size="sm" style={iconStyles.spinner} /> : 
                                                <i className="ri-delete-bin-line" style={iconStyles.base} />
                                            }
                                        </Button>
                                        <UncontrolledTooltip target={`clearBtn-${id}`}>
                                            Clear stats for interface {id}
                                        </UncontrolledTooltip>
                                    </td>
                                    )}
                                </tr>
                                <UncontrolledTooltip target={`row-${id}`}>
                                    Click to {expandedRows[id] ? 'collapse' : 'expand'} stream details
                                </UncontrolledTooltip>
                                {expandedRows[id] && (
                                    <tr>
                                        <td colSpan="8">
                                            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                                <div className="row">
                                                    {data[0].Streams?.Streams && Object.keys(data[0].Streams.Streams).length > 0 ? (
                                                        splitArrayInHalf(Object.entries(data[0].Streams.Streams)).map((columnData, colIndex) => (
                                                            <div key={colIndex} className="col-md-6">
                                                                <Table className="table-sm table-bordered mb-0">
                                                                    <thead>
                                                                        <tr>
                                                                            <th style={{ width: '80px' }}>Stream ID</th>
                                                                            <th>Bytes</th>
                                                                            <th>Pkt</th>
                                                                            <th>Sport</th>
                                                                            <th>State</th>
                                                                            <th>Time</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {columnData.map(([streamId, stream]) => (
                                                                            <tr key={streamId}>
                                                                                <td style={{ width: '80px' }}>{streamId}</td>
                                                                                <td>{stream.Bytes}</td>
                                                                                <td>{stream.Pkt}</td>
                                                                                <td>{stream.Sport}</td>
                                                                                <td>{stream.State}</td>
                                                                                <td>{stream.Time}</td>
                                                                            </tr>
                                                                        ))}
                                                                    </tbody>
                                                                </Table>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <div className="col-12">
                                                            <Table className="table-sm table-bordered mb-0">
                                                                <thead>
                                                                    <tr>
                                                                        <th style={{ width: '80px' }}>Stream ID</th>
                                                                        <th>Bytes</th>
                                                                        <th>Pkt</th>
                                                                        <th>Sport</th>
                                                                        <th>State</th>
                                                                        <th>Time</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                <tr>
                                                                    <td colSpan="6" style={{ textAlign: 'center' }}>No Streams Available</td>
                                                                </tr>
                                                            </tbody>
                                                            </Table>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))
                    )}
                </tbody>
            </Table>
        </div>
    );
})

TCP_ENCAP_PanelStats.displayName = 'TCP_ENCAP_PanelStats';

export default TCP_ENCAP_PanelStats
