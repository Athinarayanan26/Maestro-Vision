import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Input } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_ELAG_STATS, CLEAR_ELAG_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';

const ElagStats = forwardRef(function ElagStats({ searchTerm }, ref) {
    const [elagStats, setElagStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [sortColumn, setSortColumn] = useState('');
    const [sortDirection, setSortDirection] = useState('asc');
    const [selectedElags, setSelectedElags] = useState([]);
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
            if (!isIntervalFetch) {
                setLoading(false);
            }
        }
    };

    const handleRefresh = async () => {
        await fetchElagStats();
    };

    useEffect(() => {
        fetchElagStats();
        const interval = setInterval(() => {
            fetchElagStats(true);
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleSort = (column) => {
        if (column === sortColumn) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const clearSelectedElagStats = async () => {
        if (selectedElags.length === 0) {
            toast.warning('Please select at least one ELAG to clear', {
                toastId: 'warning-no-selection',
                pauseOnFocusLoss: false
            });
            return;
        }

        try {
            const requestBody = {
                deviceId: deviceIpAddress,
                isUpdate: true
            };

            selectedElags.forEach(elagId => {
                requestBody[`${elagId}/In Packets`] = 0;
                requestBody[`${elagId}/In Bytes`] = 0;
                requestBody[`${elagId}/In Bps`] = 0;
                requestBody[`${elagId}/In Pps`] = 0;
            });

            const response = await axios.post(CLEAR_ELAG_STATS, requestBody);
            if (response?.statusCode === 200) {
                toast.success('Selected ELAG statistics cleared successfully', { 
                    toastId: 'clear-selected-elags-success',
                    pauseOnFocusLoss: false 
                });
                setSelectedElags([]);
                fetchElagStats();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to clear selected ELAG statistics';
                toast.error(errorMessage, { 
                    toastId: 'clear-selected-elags-error',
                    pauseOnFocusLoss: false 
                });
            }
        } catch (err) {
            toast.error('Failed to clear selected ELAG statistics', {
                toastId: 'clear-selected-elags-error',
                pauseOnFocusLoss: false
            });
        }
    };

    useImperativeHandle(ref, () => ({
        clearSelectedElagStats,
        handleRefresh
    }));

    const columns = ['In Packets', 'In Bytes', 'In Bps', 'In Pps'];

    if (loading) {
        return (
            <div>
                <Table bordered striped>
                    <thead>
                        <tr>
                            <th style={{textAlign: 'center'}}>
                                <Input
                                    type="checkbox"
                                />
                            </th>
                            <th style={{ 
                                position: 'sticky', 
                                left: 0, 
                                background: 'white', 
                                zIndex: 1,
                                textAlign: 'center'
                            }}>
                                ELAG ID
                            </th>
                            {columns.map(column => (
                                <th key={column} style={{textAlign: 'center'}}>
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {[...Array(20)].map((_, item) => (
                            <tr key={item}>
                                <td style={{textAlign: 'center'}}>
                                    <Input
                                        type="checkbox"                                    
                                    />
                                </td>
                                <td style={{ position: 'sticky', left: 0, background: 'white', zIndex: 1, textAlign: 'center' }}>
                                    <div className="placeholder-glow">
                                        <span className="placeholder col-6"></span>
                                    </div>
                                </td>
                                {columns.map(column => (
                                    <td key={column} style={{textAlign: 'center'}}>
                                        <div className="placeholder-glow">
                                            <span className="placeholder col-6"></span>
                                        </div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        );
    }

    const filteredStats = Object.entries(elagStats).filter(([elagId]) =>
        elagId.toLowerCase().includes(searchTerm.toLowerCase())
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

    const handleCheckboxChange = (elagId) => {
        setSelectedElags(prev => {
            if (prev.includes(elagId)) {
                return prev.filter(id => id !== elagId);
            } else {
                return [...prev, elagId];
            }
        });
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedElags(sortedStats.map(([elagId]) => elagId));
        } else {
            setSelectedElags([]);
        }
    };

    return (
        <div>
            <Table bordered striped>
                <thead>
                    <tr>
                        <th style={{textAlign: 'center'}}>
                            <Input 
                                type="checkbox" 
                                onChange={handleSelectAll}
                                checked={selectedElags.length === sortedStats.length && sortedStats.length > 0}
                            />
                        </th>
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
                    </tr>
                </thead>
                <tbody>
                    {sortedStats.map(([elagId, stats]) => (
                        <tr key={elagId}>
                            <td style={{textAlign: 'center'}}>
                                <Input 
                                    type="checkbox"
                                    checked={selectedElags.includes(elagId)}
                                    onChange={() => handleCheckboxChange(elagId)}
                                />
                            </td>
                            <td style={{ position: 'sticky', left: 0, background: 'white', zIndex: 1, textAlign: 'center' }}>{elagId}</td>
                            {columns.map(column => (
                                <td key={column} style={{textAlign: 'center'}}>{stats[column]}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
});

export default ElagStats;
