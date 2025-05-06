import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_STATS, CLEAR_TCP_ENCAP_SERVICE_STATS } from '../../../../../../helpers/url_helper';
import { Table, Spinner, UncontrolledTooltip, Button } from 'reactstrap';
import NoDataFound from '../../../NoData';
import { toast } from 'react-toastify';
import { ipReassemblyStyles } from '../../../CommonStyle';
import { useDeviceManagement } from '../../../../Context/DeviceManagementContext';

const TCP_ENCAP_ServiceStats = React.forwardRef((props, ref) => {
    const { isAdmin } = useDeviceManagement();
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [expandedRows, setExpandedRows] = useState({});
    const [clearLoading, setClearLoading] = useState({});
    const deviceId = useParams().id;

    // useEffect(() => {
    //     fetchData();
    // }, [deviceId]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_TCP_ENCAP_SERVICE_STATS, {
                deviceId: deviceId
            });
            setServiceData(response?.Id);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = async (id) => {
        try {
            setClearLoading(prev => ({ ...prev, [id]: true }));
            const response = await axios.delete(CLEAR_TCP_ENCAP_SERVICE_STATS, {
                data: {
                    deviceId: deviceId,
                    id: id
                }
            });
            if (response?.statusCode === 200) {
                toast.success("Service cleared successfully", {
                    toastId: `clear-success-${id}`,
                    pauseOnFocusLoss: false
                });
                fetchData();
            } else {
                toast.error(response?.message || "Failed to clear service", {
                    toastId: `clear-error-${id}`,
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Failed to clear service", {
                toastId: `clear-error-${id}`,
                pauseOnFocusLoss: false
            });
            console.error('Error clearing service:', error);
        } finally {
            setClearLoading(prev => ({ ...prev, [id]: false }));
        }
    };

    const toggleRow = (id) => {
        setExpandedRows(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    // Expose fetchData to parent
    React.useImperativeHandle(ref, () => ({
        fetchData
    }));

    return (
        <div>
            <div className="table-responsive">
                <Table className="align-middle mb-0" hover bordered>
                    <thead> 
                        <tr>
                            <th scope="col" style={{width: '10%'}}>ID</th>
                            <th scope="col" style={{width: '10%'}}>Pkt Drop</th>
                            <th scope="col" style={{width: '10%'}}>Pkt Trans</th>
                            <th scope="col" style={{width: '15%'}}>Pkt Trans Bytes</th>
                            <th scope="col" style={{width: '10%'}}>Pre Status</th>
                            <th scope="col" style={{width: '15%'}}>Total Stream Cnt</th>
                            <th scope="col" style={{width: '15%'}}>Working Stream Cnt</th>
                            <th scope="col" style={{width: '10%'}}>Streams</th>
                            {isAdmin && (
                                <th scope="col" style={{width: '5%'}}>Action</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="9">
                                    <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                                        <Spinner color="primary" />
                                    </div>
                                </td>
                            </tr>
                        ) : !serviceData ? (
                            <tr>
                                <td colSpan="9">
                                    <NoDataFound />
                                </td>
                            </tr>
                        ) : (
                            Object.entries(serviceData).map(([id, dataArray]) => {
                                const data = dataArray[0];
                                return (
                                    <React.Fragment key={id}>
                                        <tr onClick={() => toggleRow(id)} style={{ cursor: 'pointer' }} id={`row-${id}`}>
                                            <td>{id}</td>
                                            <td>{data["Pkt Drop"]}</td>
                                            <td>{data["Pkt Trans"]}</td>
                                            <td>{data["Pkt Trans Bytes"]}</td>
                                            <td>{data["Pre Status"]}</td>
                                            <td>{data["Total Stream Cnt"]}</td>
                                            <td>{data["Working Stream Cnt"]}</td>
                                            <td>
                                                <i className={`ri-arrow-${expandedRows[id] ? 'down' : 'right'}-s-line me-2`}></i>
                                                {data.Streams?.Streams && Object.keys(data.Streams.Streams).length > 0 ? 'View Streams' : 'No Streams'}
                                            </td>
                                            {isAdmin && (
                                            <td onClick={(e) => e.stopPropagation()}>
                                                <Button 
                                                    style={ipReassemblyStyles.clearButton}
                                                    onClick={() => handleClear(id)}
                                                    disabled={clearLoading[id]}
                                                    id={`clear-btn-${id}`}
                                                >
                                                    {clearLoading[id] ? (
                                                        <Spinner size="sm" style={ipReassemblyStyles.spinner} />
                                                    ) : (
                                                        <i className="ri-eraser-line" style={ipReassemblyStyles.icon}></i>
                                                    )}
                                                </Button>
                                                <UncontrolledTooltip target={`clear-btn-${id}`}>
                                                    Clear Service
                                                </UncontrolledTooltip>
                                            </td>
                                            )}
                                        </tr>
                                        <UncontrolledTooltip target={`row-${id}`}>
                                            Click to {expandedRows[id] ? 'collapse' : 'expand'} details
                                        </UncontrolledTooltip>
                                        {expandedRows[id] && (
                                            <tr>
                                                <td colSpan="9">
                                                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                                        <Table className="table-sm table-bordered mb-0" hover>
                                                            <thead>
                                                                <tr>
                                                                    <th style={{width: '15%'}}>Stream ID</th>
                                                                    <th style={{width: '20%'}}>Bytes</th>
                                                                    <th style={{width: '15%'}}>Pkt</th>
                                                                    <th style={{width: '15%'}}>Sport</th>
                                                                    <th style={{width: '15%'}}>State</th>
                                                                    <th style={{width: '20%'}}>Time</th>
                                                                </tr>
                                                            </thead>
                                                            {data.Streams?.Streams && Object.keys(data.Streams.Streams).length > 0 ? (
                                                                <tbody>
                                                                    {Object.entries(data.Streams.Streams).map(([streamId, stream]) => (
                                                                        <tr key={streamId}>
                                                                            <td>{streamId}</td>
                                                                            <td>{stream.Bytes}</td>
                                                                            <td>{stream.Pkt}</td>
                                                                            <td>{stream.Sport}</td>
                                                                            <td>{stream.State}</td>
                                                                            <td>{stream.Time}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            ) : (
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan="6" style={{ textAlign: 'center' }}>No Streams Available</td>
                                                                    </tr>
                                                                </tbody>
                                                            )}
                                                        </Table>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                );
                            })
                        )}
                    </tbody>
                </Table>
            </div>
        </div>
    )
})

TCP_ENCAP_ServiceStats.displayName = 'TCP_ENCAP_ServiceStats';

export default TCP_ENCAP_ServiceStats
