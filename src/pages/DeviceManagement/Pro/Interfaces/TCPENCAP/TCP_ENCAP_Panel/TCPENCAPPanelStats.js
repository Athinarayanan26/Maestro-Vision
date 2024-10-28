import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_PANEL_STATS, CLEAR_TCP_ENCAP_PANEL_STATS } from '../../../../../../helpers/url_helper';
import { Placeholder, Table, Button, ButtonGroup } from 'reactstrap';

const TCP_ENCAP_PanelStats = ({ searchTerm }) => {
    const [panelData, setPanelData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [chartType, setChartType] = useState('table');
    const deviceId = useParams().id;

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCP_ENCAP_PANEL_STATS, {
                deviceId: deviceId
            })
            setPanelData(response)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error)
            setError(error)
            setLoading(false)
        }
    };

    const clearStats = async () => {
        try {
            setLoading(true);
            await axios.post(CLEAR_TCP_ENCAP_PANEL_STATS, {
                deviceId: deviceId
            });
            await fetchData();
        } catch (error) {
            console.error('Error clearing stats:', error);
            setError(error);
            setLoading(false);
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
    if (!panelData || !panelData.Id) return (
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

    const filterData = (data) => {
        if (!searchTerm) return data;
        return Object.fromEntries(
            Object.entries(data).filter(([id, rowData]) => 
                id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                Object.values(rowData).some(value => 
                    value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
                )
            )
        );
    };

    const renderTable = () => {
        const filteredData = filterData(panelData.Id);
        const headers = Object.keys(Object.values(filteredData)[0] || {});
        return (
            <Table bordered>
                <thead>
                    <tr>
                        <th>ID</th>
                        {headers.map(header => (
                            <th key={header}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(filteredData).map(([id, data]) => (
                        <tr key={id}>
                            <td>{renderCell(id)}</td>
                            {headers.map(header => (
                                <td key={header}>{renderCell(data[header])}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </Table>
        );
    };

    const renderChart = () => {
        // Implement chart rendering based on chartType
        // For now, we'll just return a placeholder
        return <div>Chart: {chartType}</div>;
    };

    return (
        <div>
            <div className="mb-3 d-flex justify-content-between align-items-center">
                <Button color="danger" onClick={clearStats}>Clear Stats</Button>
                {/* <ButtonGroup>
                    <Button color="primary" onClick={() => setChartType('table')} active={chartType === 'table'}>Table</Button>
                    <Button color="primary" onClick={() => setChartType('pie')} active={chartType === 'pie'}>Pie Chart</Button>
                    <Button color="primary" onClick={() => setChartType('line')} active={chartType === 'line'}>Line Chart</Button>
                    <Button color="primary" onClick={() => setChartType('bar')} active={chartType === 'bar'}>Bar Chart</Button>
                </ButtonGroup> */}
            </div>
           {/* {chartType === 'table' ? renderTable() : renderChart()} */}
            { renderTable()}
        </div>
    )
}

export default TCP_ENCAP_PanelStats
