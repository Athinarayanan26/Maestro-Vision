import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_STATS, CLEAR_TCP_ENCAP_SERVICE_STATS } from '../../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Collapse, ButtonGroup } from 'reactstrap';

const TCP_ENCAP_ServiceStats = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedRows, setExpandedRows] = useState({});
    const [chartType, setChartType] = useState('table');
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
        try {
            await axios.post(CLEAR_TCP_ENCAP_SERVICE_STATS, {
                deviceId: deviceId
            });
            fetchData(); // Refresh data after clearing
        } catch (error) {
            console.error('Error clearing stats:', error);
        }
    };

    if (loading) return (
        <div className='d-flex flex-column'>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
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

    const toggleRow = (id) => {
        setExpandedRows(prevState => ({
            ...prevState,
            [id]: !prevState[id]
        }));
    };

    const renderCell = (value) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }
        return <span>{highlightText(value.toString())}</span>;
    };

    const renderTable = () => {
        if (!serviceData || !serviceData.Id) return null;

        return (
            <Table bordered>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Pkt Drop</th>
                        <th>Pkt Trans</th>
                        <th>Pkt Trans Bytes</th>
                        <th>Pre Status</th>
                        <th>Total Stream Cnt</th>
                        <th>Working Stream Cnt</th>
                        <th>Streams</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(serviceData.Id).map(([id, data]) => (
                        <React.Fragment key={id}>
                            <tr>
                                <td>{renderCell(id)}</td>
                                <td>{renderCell(data["Pkt Drop"])}</td>
                                <td>{renderCell(data["Pkt Trans"])}</td>
                                <td>{renderCell(data["Pkt Trans Bytes"])}</td>
                                <td>{renderCell(data["Pre Status"])}</td>
                                <td>{renderCell(data["Total Stream Cnt"])}</td>
                                <td>{renderCell(data["Working Stream Cnt"])}</td>
                                <td>
                                    <Button color="primary" onClick={() => toggleRow(id)} style={{ marginBottom: '1rem' }}>
                                        {expandedRows[id] ? 'Hide' : 'Show'} Streams
                                    </Button>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan="8">
                                    <Collapse isOpen={expandedRows[id]}>
                                        <Table bordered>
                                            <thead>
                                                <tr>
                                                    <th>Stream ID</th>
                                                    {Object.keys(data.Streams.Id).length > 0 && 
                                                        Object.keys(Object.values(data.Streams.Id)[0]).map(key => (
                                                            <th key={key}>{key}</th>
                                                        ))
                                                    }
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {Object.entries(data.Streams.Id).map(([streamId, streamData]) => (
                                                    <tr key={streamId}>
                                                        <td>{renderCell(streamId)}</td>
                                                        {Object.values(streamData).map((value, index) => (
                                                            <td key={index}>{renderCell(value)}</td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </Collapse>
                                </td>
                            </tr>
                        </React.Fragment>
                    ))}
                </tbody>
            </Table>
        );
    };

    const renderChart = () => {
        // Implement chart rendering logic here based on chartType
        return <div>Chart: {chartType}</div>;
    };

    return (
        <div>
            <div className="mb-3 d-flex justify-content-between align-items-center">
                <Button color="danger" onClick={clearStats}>Clear Stats</Button>
                <ButtonGroup>
                    <Button color="primary" onClick={() => setChartType('table')} active={chartType === 'table'}>Table</Button>
                    <Button color="primary" onClick={() => setChartType('pie')} active={chartType === 'pie'}>Pie Chart</Button>
                    <Button color="primary" onClick={() => setChartType('bar')} active={chartType === 'bar'}>Bar Chart</Button>
                    <Button color="primary" onClick={() => setChartType('line')} active={chartType === 'line'}>Line Chart</Button>
                </ButtonGroup>
            </div>
            {chartType === 'table' ? renderTable() : renderChart()}
        </div>
    )
}

export default TCP_ENCAP_ServiceStats
