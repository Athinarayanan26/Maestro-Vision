import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Table, 
    Spinner, 
    Input, 
    Button, 
    Row, 
    Col, 
    UncontrolledPopover, 
    PopoverBody, 
    UncontrolledTooltip
} from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_IP_REASSEMBLY_STATS, CLEAR_IP_REASSEMBLY_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';

const IPReass = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedRows, setSelectedRows] = useState([]);
    const [clearingStats, setClearingStats] = useState(false);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [activeFilter, setActiveFilter] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);

    const [columnFilters, setColumnFilters] = useState({
        field: '',
        value: ''
    });
    
    const deviceId = useParams().id;

    const styles = {
        filterButton: {
            background: 'transparent',
            border: 'none',
            padding: '2px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_IP_REASSEMBLY_STATS, {
                deviceId: deviceId
            });
            setData(response);
            setLoading(false);
        } catch (err) {
            setError(err);
            setLoading(false);
        } finally {
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [deviceId]);

    const handleFilterChange = (columnName, value) => {
        setColumnFilters(prev => ({
            ...prev,
            [columnName]: value
        }));
    };

    const handleRowSelect = (key) => {
        setSelectedRows(prev => {
            if (prev.includes(key)) {
                return prev.filter(item => item !== key);
            } else {
                return [...prev, key];
            }
        });
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allKeys = filteredData.map(([key]) => key);
            setSelectedRows(allKeys);
        } else {
            setSelectedRows([]);
        }
    };

    const clearStats = async () => {
        setClearingStats(true);
        try {
            const payload = {
                deviceId: deviceId,
                "isUpdate": true,
            };
            selectedRows.forEach(field => {
                payload[field] = 0;
            });

            const response = await axios.post(CLEAR_IP_REASSEMBLY_STATS, payload);
            if (response?.statusCode === 200) {
                if (selectedRows.length === Object.keys(data).length) {
                    toast.success('All stats cleared successfully', { toastId: 'clear-all-success', pauseOnFocusLoss: false });
                } else {
                    toast.success(`Stats cleared for: ${selectedRows.join(', ')}`, { toastId: 'clear-selected-success', pauseOnFocusLoss: false });
                }
                await fetchData();
                setSelectedRows([]);
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to clear stats';
                toast.error(errorMessage, { toastId: 'clear-stats-error', pauseOnFocusLoss: false });
            }
        } catch (err) {
            toast.error('Failed to clear stats', { toastId: 'clear-stats-error', pauseOnFocusLoss: false });
        } finally {
            setClearingStats(false);
        }
    };

    const renderFilterPopover = (columnName) => (
        <PopoverBody>
            <Input
                type="text"
                placeholder={`Filter ${columnName}...`}
                value={columnFilters[columnName] || ''}
                onChange={(e) => handleFilterChange(columnName, e.target.value)}
                autoFocus
            />
        </PopoverBody>
    );

    if (loading) {
        return <div className="text-center"><Spinner color="primary" /></div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    if (!data || Object.keys(data).length === 0) {
        return <div> <NoDataFound/></div>;
    }

    const filteredData = Object.entries(data)
        .filter(([key, value]) => {
            const fieldMatch = columnFilters.field ? 
                key.toLowerCase().includes(columnFilters.field.toLowerCase()) : 
                true;

            const valueMatch = columnFilters.value ? 
                value.toString().toLowerCase().includes(columnFilters.value.toLowerCase()) : 
                true;

            return fieldMatch && valueMatch;
        });

    return (
        <div>
            <Row className="mb-3 mt-2">
                <Col className="text-end">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '4px',
                    padding: '4px 8px',
                    background: '#fff',
                    borderRadius: '6px',
                    height: '40px'
                }}>
                    {/* Refresh Button */}
                    <Button 
                        id="refreshButton"
                        onClick={fetchData}
                        disabled={refreshing}
                        style={{
                            width: '28px',
                            height: '28px',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '4px',
                            background: '#e6f3ff',
                            border: '1px solid #0d6efd',
                            color: '#0d6efd'
                        }}
                    >
                        {refreshing ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-refresh-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="refreshButton">
                        Refresh Stats
                    </UncontrolledTooltip>

                    {/* Clear Stats Button */}
                    <Button 
                        id="clearStatsBtn"
                        onClick={clearStats}
                        disabled={selectedRows.length === 0 || clearingStats}
                        style={{
                            width: '28px',
                            height: '28px',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '4px',
                            background: '#fff7e6',
                            border: '1px solid #f59e0b',
                            color: '#f59e0b',
                            opacity: clearingStats ? 0.6 : 1
                        }}
                    >
                        {clearingStats ? (
                            <Spinner size="sm" style={{ width: '14px', height: '14px' }} />
                        ) : (
                            <i className="ri-delete-bin-line" style={{ fontSize: '14px' }}></i>
                        )}
                    </Button>
                    <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                        Clear Selected Stats
                    </UncontrolledTooltip>
                </div>
            </Col>
            </Row>

            <div style={{ height: '390px', overflowY: 'auto' }}>
                <Table bordered hover>
                    <thead>
                    <tr
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
    >
        <th style={{width: '50px'}} className="text-center">
            <Input
                type="checkbox"
                onChange={handleSelectAll}
                checked={selectedRows.length === filteredData.length && filteredData.length > 0}
                indeterminate={selectedRows.length > 0 && selectedRows.length < filteredData.length}
                style={{
                    opacity: isHeaderHovered || selectedRows.length > 0 ? 1 : 0,
                    transition: 'opacity 0.2s ease'
                }}
            />
        </th>
                            <th>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                    <span>Field</span>
                                    <button
                                        id="filter-field"
                                        style={{
                                            ...styles.filterButton,
                                            color: columnFilters.field ? '#0d6efd' : '#666'
                                        }}
                                        onClick={() => setActiveFilter(prev => prev === 'field' ? null : 'field')}
                                    >
                                        <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                                    </button>
                                    <UncontrolledPopover
                                        placement="right"
                                        target="filter-field"
                                        isOpen={activeFilter === 'field'}
                                        toggle={() => setActiveFilter(prev => prev === 'field' ? null : 'field')}
                                        trigger="legacy"
                                    >
                                        {renderFilterPopover('field')}
                                    </UncontrolledPopover>
                                </div>
                            </th>
                            <th>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                    <span>Value</span>
                                    <button
                                        id="filter-value"
                                        style={{
                                            ...styles.filterButton,
                                            color: columnFilters.value ? '#0d6efd' : '#666'
                                        }}
                                        onClick={() => setActiveFilter(prev => prev === 'value' ? null : 'value')}
                                    >
                                        <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                                    </button>
                                    <UncontrolledPopover
                                        placement="right"
                                        target="filter-value"
                                        isOpen={activeFilter === 'value'}
                                        toggle={() => setActiveFilter(prev => prev === 'value' ? null : 'value')}
                                        trigger="legacy"
                                    >
                                        {renderFilterPopover('value')}
                                    </UncontrolledPopover>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map(([key, value]) => (
                            <tr 
                                key={key}
                                onMouseEnter={() => setHoveredRow(key)}
                                onMouseLeave={() => setHoveredRow(null)}
                            >
                                <td className="text-center">
                                    {(hoveredRow === key || selectedRows.length > 0) && (
                                        <Input
                                            type="checkbox"
                                            checked={selectedRows.includes(key)}
                                            onChange={() => handleRowSelect(key)}
                                        />
                                    )}
                                </td>
                                <td>{key}</td>
                                <td>{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export default IPReass;