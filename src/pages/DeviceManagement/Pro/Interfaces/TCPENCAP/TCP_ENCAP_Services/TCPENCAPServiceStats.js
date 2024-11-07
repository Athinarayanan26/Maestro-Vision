import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_STATS } from '../../../../../../helpers/url_helper';
import { Table, Spinner, UncontrolledTooltip } from 'reactstrap';

const TCP_ENCAP_ServiceStats = () => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedRows, setExpandedRows] = useState({});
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

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <Spinner color="primary" />
        </div>
    );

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
                        </tr>
                    </thead>
                    <tbody>
                        {serviceData && Object.entries(serviceData).map(([id, data]) => (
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
                                </tr>
                                <UncontrolledTooltip target={`row-${id}`}>
                                    Click to {expandedRows[id] ? 'collapse' : 'expand'} details
                                </UncontrolledTooltip>
                                {expandedRows[id] && data[0].Streams?.Streams && Object.keys(data[0].Streams.Streams).length > 0 && (
                                    <tr>
                                        <td colSpan="7">
                                            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                                <div className="row">
                                                    {splitArrayInHalf(Object.entries(data[0].Streams.Streams)).map((columnData, colIndex) => (
                                                        <div key={colIndex} className="col-md-6">
                                                            <Table className="table-sm table-bordered mb-0">
                                                                <thead>
                                                                    <tr>
                                                                        <th style={{width: '80px'}}>Stream ID</th>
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
                                                                            <td style={{width: '80px'}}>{streamId}</td>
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
                                                    ))}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                        {(!serviceData || Object.keys(serviceData).length === 0) && (
                            <tr>
                                <td colSpan="7" className="text-center">No data available</td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </div>
        </div>
    )
}

export default TCP_ENCAP_ServiceStats
