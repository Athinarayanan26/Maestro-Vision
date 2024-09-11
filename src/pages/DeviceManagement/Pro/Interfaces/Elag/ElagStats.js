import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Card, CardBody, Placeholder} from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_ELAG_STATS, CLEAR_ELAG_STATS } from '../../../../../helpers/url_helper';

const ElagStats = forwardRef(function ElagStats({ searchTerm, counterCleared, setCounterCleared }, ref) {
    const [elagStats, setElagStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortColumn, setSortColumn] = useState('');
    const [sortDirection, setSortDirection] = useState('asc');
    const { deviceId } = useParams();

    useEffect(() => {
        fetchElagStats();
    }, []);

    const fetchElagStats = async () => {
        try {
            // Simulating API call with mock data
            const mockData = {
                "G1": {
                    "package_sequence": 0,
                    "package_sequence_counter": 0,
                    "package_sequence_flow": 0,
                    "sflow_append_queue_failed": 0,
                    "sflow_buffer_create": 0,
                    "sflow_buffer_delete": 0,
                    "sflow_counters_sample_send": 0,
                    "sflow_flow_sample_send": 0
                },
                "G2": {
                    "package_sequence": 0,
                    "package_sequence_counter": 0,
                    "package_sequence_flow": 0,
                    "sflow_append_queue_failed": 0,
                    "sflow_buffer_create": 0,
                    "sflow_buffer_delete": 0,
                    "sflow_counters_sample_send": 0,
                    "sflow_flow_sample_send": 0
                }
            };
            setElagStats(mockData);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch ELAG statistics');
            setLoading(false);
        }
    };

    const handleSort = (column) => {
        if (column === sortColumn) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const clearCounter = async () => {
        try {
            const { message } = await axios.post(CLEAR_ELAG_STATS, { deviceId });
            alert(message);
            fetchElagStats();
        } catch (err) {
            setError('Failed to clear ELAG statistics');
        }
    };

    useEffect(() => {
        if (counterCleared) {
            clearCounter();
            setCounterCleared(false);
        }
    }, [counterCleared, setCounterCleared]);

    useImperativeHandle(ref, () => ({
        clearCounter
    }));

    if (loading) 
        return (
        <Card>
          <CardBody>
            <Table responsive>
              <thead>
                <tr>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                  <th><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></th>
                </tr>
              </thead>
              <tbody>
                {[...Array(3)].map((_, index) => (
                  <tr key={index}>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </CardBody>
        </Card>
      );

    if (error) return <div>{error}</div>;

    const columns = Object.keys(Object.values(elagStats)[0] || {});

    const filteredStats = Object.entries(elagStats).filter(([elagId, stats]) =>
        elagId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Object.values(stats).some(value => 
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const sortedStats = filteredStats.sort((a, b) => {
        if (sortColumn === 'elagId') {
            return sortDirection === 'asc' ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]);
        }
        const aValue = a[1][sortColumn];
        const bValue = b[1][sortColumn];
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    return (
        <Card>
            <CardBody>
                <Table responsive striped>
                    <thead>
                        <tr>
                            <th 
                                onClick={() => handleSort('elagId')} 
                                style={{ 
                                    position: 'sticky', 
                                    left: 0, 
                                    background: 'white', 
                                    zIndex: 1,
                                    cursor: 'pointer'
                                }}
                            >
                                ELAG ID {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}
                            </th>
                            {columns.map(column => (
                                <th key={column} onClick={() => handleSort(column)} style={{cursor: 'pointer'}}>
                                    {column} {sortColumn === column && (sortDirection === 'asc' ? '▲' : '▼')}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedStats.map(([elagId, stats]) => (
                            <tr key={elagId}>
                                <td style={{ position: 'sticky', left: 0, background: 'white', zIndex: 1 }}>{elagId}</td>
                                {columns.map(column => (
                                    <td key={column}>{stats[column]}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </CardBody>
        </Card>
    );
});

export default ElagStats;
