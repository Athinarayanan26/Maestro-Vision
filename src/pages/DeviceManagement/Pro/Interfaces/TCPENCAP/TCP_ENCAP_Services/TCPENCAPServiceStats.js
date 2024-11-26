import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_STATS, CLEAR_TCP_ENCAP_SERVICE_STATS } from '../../../../../../helpers/url_helper';
import { Table, Spinner, UncontrolledTooltip, Button } from 'reactstrap';
import NoDataFound from '../../../NoData';
import { toast } from 'react-toastify';
import { ipReassemblyStyles } from '../../../CommonStyle';

const TCP_ENCAP_ServiceStats = () => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedRows, setExpandedRows] = useState({});
    const [clearLoading, setClearLoading] = useState({});
    const deviceId = useParams().id;

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCP_ENCAP_SERVICE_STATS, {
                deviceId: deviceId
            });
            setServiceData(response?.Id);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const handleClear = async (id) => {
        try {
            setClearLoading(prev => ({ ...prev, [id]: true }));
            const response = await axios.post(CLEAR_TCP_ENCAP_SERVICE_STATS, {
                deviceId: deviceId,
                id: id
            });
            if (response?.statusCode === 200) {
                toast.success("Service cleared successfully");
                fetchData();
            } else {
                toast.error(response?.message || "Failed to clear service");
            }
        } catch (error) {
            toast.error("Failed to clear service");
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

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <Spinner color="primary" />
        </div>
    );

    if (!serviceData || Object.keys(serviceData).length === 0) {
        return <NoDataFound />;
    }

    return (
        <div>
            <div className="table-responsive">
                <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Pkt Drop</th>
                            <th scope="col">Pkt Trans</th>
                            <th scope="col">Pkt Trans Bytes</th>
                            <th scope="col">Pre Status</th>
                            <th scope="col">Total Stream Cnt</th>
                            <th scope="col">Working Stream Cnt</th>
                            <th scope="col">Streams</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {serviceData && Object.entries(serviceData).map(([id, data]) => (
                            <React.Fragment key={id}>
                                <tr onClick={() => toggleRow(id)} style={{ cursor: 'pointer' }} id={`row-${id}`}>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            {id}
                                        </div>
                                    </td>
                                    <td>{data["Pkt Drop"]}</td>
                                    <td>{data["Pkt Trans"]}</td>
                                    <td>{data["Pkt Trans Bytes"]}</td>
                                    <td>{data["Pre Status"]}</td>
                                    <td>{data["Total Stream Cnt"]}</td>
                                    <td>{data["Working Stream Cnt"]}</td>
                                    <td>
                                        <i className={`ri-arrow-${expandedRows[id] ? 'down' : 'right'}-s-line me-2`}></i>
                                        {data.Streams && Object.keys(data.Streams).length > 0 ? 'View Streams' : 'No Streams'}
                                    </td>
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
                                </tr>
                                <UncontrolledTooltip target={`row-${id}`}>
                                    Click to {expandedRows[id] ? 'collapse' : 'expand'} details
                                </UncontrolledTooltip>
                                {expandedRows[id] && (
                                    <tr>
                                        <td colSpan="9">
                                            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                                <Table className="table-sm table-bordered mb-0">
                                                    <thead>
                                                        <tr>
                                                            <th>Stream ID</th>
                                                            <th>Bytes</th>
                                                            <th>Pkt</th>
                                                            <th>Sport</th>
                                                            <th>State</th>
                                                            <th>Time</th>
                                                        </tr>
                                                    </thead>
                                                    {data.Streams && Object.keys(data.Streams).length > 0 ? (
                                                        <tbody>
                                                            {Object.entries(data.Streams).map(([streamId, stream]) => (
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
                        ))}
                    </tbody>
                </Table>
            </div>
        </div>
    )
}

export default TCP_ENCAP_ServiceStats
