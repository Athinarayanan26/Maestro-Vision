import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Card, CardBody, Spinner, Button } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_ELAG_STATS, CLEAR_ELAG_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const ElagStats = forwardRef(function ElagStats({ searchTerm, counterCleared, setCounterCleared , refreshInterval }, ref) {
    const [elagStats, setElagStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortColumn, setSortColumn] = useState('');
    const [sortDirection, setSortDirection] = useState('asc');
    const deviceIpAddress = useParams().id;

    const fetchElagStats = async (isIntervalFetch = false) => {
        try {
            if (!isIntervalFetch) {
                setLoading(true);
            }
            const response = await axios.post(GET_ELAG_STATS, {
                deviceId: deviceIpAddress
            });
            setElagStats(response.Id);
            if (!isIntervalFetch) {
                setLoading(false);
            }
        } catch (err) {
            setError('Failed to fetch ELAG statistics');
            if (!isIntervalFetch) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchElagStats();
    }, []);

    useEffect(() => {
        let intervalId;
        if (refreshInterval !== null) {
            intervalId = setInterval(() => {
                fetchElagStats(true);
            }, refreshInterval * 1000);
        }
        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [refreshInterval]);

    const handleSort = (column) => {
        if (column === sortColumn) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const clearCounter = async (elagId) => {
        try {
            const response = await axios.post(CLEAR_ELAG_STATS, { 
                deviceId: deviceIpAddress,
                elagId: elagId,
                stats: {
                    'In Packets': 0,
                    'In Bytes': 0,
                    'In Bps': 0,
                    'In Pps': 0
                }
            });
            if (response.statusCode === 200) {
                toast.success(`ELAG ${elagId} statistics cleared successfully`, {
                    toastId: `clear-elag-stats-success-${elagId}`,
                    pauseOnFocusLoss: false
                });
                fetchElagStats();
            } else {
                toast.error(response.message, {
                    toastId: `clear-elag-stats-error-${elagId}`,
                    pauseOnFocusLoss: false
                });
            }
        } catch (err) {
            toast.error(`Failed to clear ELAG ${elagId} statistics`, {
                toastId: `clear-elag-stats-error-${elagId}`,
                pauseOnFocusLoss: false
            });
        }
    };

    useEffect(() => {
        if (counterCleared) {
            Object.keys(elagStats).forEach(elagId => clearCounter(elagId));
            setCounterCleared(false);
        }
    }, [counterCleared, setCounterCleared]);

    useImperativeHandle(ref, () => ({
        clearCounter: () => Object.keys(elagStats).forEach(elagId => clearCounter(elagId))
    }));

    if (loading) 
        return (
        <Card>
          <CardBody className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <Spinner color="primary" />
          </CardBody>
        </Card>
      );

    if (error) return <div>{error}</div>;

    const columns = ['In Packets', 'In Bytes', 'In Bps', 'In Pps'];

    const filteredStats = Object.entries(elagStats).filter(([elagId, stats]) =>
        elagId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Object.values(stats).some(value => 
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const sortedStats = filteredStats.sort((a, b) => {
        if (sortColumn === 'elagId') {
            const aId = parseInt(a[0].replace('ELAG', ''));
            const bId = parseInt(b[0].replace('ELAG', ''));
            return sortDirection === 'asc' ? aId - bId : bId - aId;
        }
        const aValue = parseFloat(a[1][sortColumn]);
        const bValue = parseFloat(b[1][sortColumn]);
        if (isNaN(aValue) && isNaN(bValue)) return 0;
        if (isNaN(aValue)) return sortDirection === 'asc' ? 1 : -1;
        if (isNaN(bValue)) return sortDirection === 'asc' ? -1 : 1;
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return (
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
                            cursor: 'pointer',
                            textAlign: 'center'
                        }}
                    >
                        ELAG ID {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </th>
                    {columns.map(column => (
                        <th key={column} onClick={() => handleSort(column)} style={{cursor: 'pointer', textAlign: 'center'}}>
                            {column} {sortColumn === column && (sortDirection === 'asc' ? '▲' : '▼')}
                        </th>
                    ))}
                    <th style={{textAlign: 'center'}}>Actions</th>
                </tr>
            </thead>
            <tbody>
                {sortedStats.map(([elagId, stats]) => (
                    <tr key={elagId}>
                        <td style={{ position: 'sticky', left: 0, background: 'white', zIndex: 1, textAlign: 'center' }}>{elagId}</td>
                        {columns.map(column => (
                            <td key={column} style={{textAlign: 'center'}}>{stats[column]}</td>
                        ))}
                        <td style={{textAlign: 'center'}}>
                            <Button color="primary" size="sm" onClick={() => clearCounter(elagId)}>
                                Clear
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
});

export default ElagStats;
