import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import axios from 'axios';
import { Table, Input, Button, UncontrolledPopover, PopoverBody, Spinner } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_ELAG_STATS, CLEAR_ELAG_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';

// Add CSS
const styles = {
    filterPopover: {
        minWidth: '200px'
    },
    filterButton: {
        transition: 'color 0.2s ease'
    },
    filterButtonHover: {
        color: '#0d6efd !important'
    },
    checkboxCell: {
        width: '40px',
        textAlign: 'center',
        opacity: 0,
        transition: 'opacity 0.2s ease'
    },
    tableRow: {
        transition: 'background-color 0.2s ease',
        '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.02)'
        }
    }
};

// Add this CSS to your stylesheet
const cssStyles = `
    .checkbox-cell {
        width: 40px;
        text-align: center;
        opacity: 0;
        transition: opacity 0.2s ease;
    }

    tr:hover .checkbox-cell {
        opacity: 1 !important;
    }

    .table-row:hover {
        background-color: rgba(0, 0, 0, 0.02);
    }

    .table-row {
        transition: background-color 0.2s ease;
    }
`;

const ElagStats = forwardRef(function ElagStats({ searchTerm }, ref) {
    const [elagStats, setElagStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [sortColumn, setSortColumn] = useState('');
    const [sortDirection, setSortDirection] = useState('asc');
    const [selectedElags, setSelectedElags] = useState([]); 
    const [columnFilters, setColumnFilters] = useState({});
    const [activeFilter, setActiveFilter] = useState(null);
    const deviceIpAddress = useParams().id;
    const popoverRef = useRef(null);

    const columns = ['In Packets', 'In Bytes', 'In Bps', 'In Pps'];

    // Add style tag to document head
    useEffect(() => {
        const styleTag = document.createElement('style');
        styleTag.innerHTML = cssStyles;
        document.head.appendChild(styleTag);
        return () => {
            document.head.removeChild(styleTag);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (activeFilter && 
                !event.target.closest('.filter-popover') && 
                !event.target.closest('.filter-button')) {
                setActiveFilter(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeFilter]);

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

    const handleColumnFilterChange = (column, value) => {
        setColumnFilters(prev => ({
            ...prev,
            [column]: value
        }));
    };

    const clearColumnFilter = (column) => {
        setColumnFilters(prev => {
            const newFilters = { ...prev };
            delete newFilters[column];
            return newFilters;
        });
        setActiveFilter(null);
    };

    const getFilteredStats = () => {
        return Object.entries(elagStats).filter(([elagId, stats]) => {
            // Global search term filter
            const matchesSearchTerm = elagId.toLowerCase().includes(searchTerm.toLowerCase());
            
            // Column-specific filters
            const matchesColumnFilters = Object.entries(columnFilters).every(([column, filterValue]) => {
                if (!filterValue) return true;
                
                if (column === 'elagId') {
                    return elagId.toLowerCase().includes(filterValue.toLowerCase());
                }
                
                return stats[column]?.toString().toLowerCase().includes(filterValue.toLowerCase());
            });

            return matchesSearchTerm && matchesColumnFilters;
        });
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
        const filteredStats = getFilteredStats();
        if (e.target.checked) {
            setSelectedElags(filteredStats.map(([elagId]) => elagId));
        } else {
            setSelectedElags([]);
        }
    };

    const renderFilterPopover = (column) => (
        <PopoverBody className="filter-popover" style={styles.filterPopover}>
            <div style={{ padding: '0px' }}>
                <Input
                    type="text"
                    placeholder={`Filter ${column}...`}
                    value={columnFilters[column] || ''}
                    onChange={(e) => handleColumnFilterChange(column, e.target.value)}
                    style={{
                        fontSize: '13px',
                        padding: '4px 8px',
                        marginBottom: '8px'
                    }}
                    onClick={(e) => e.stopPropagation()}
                />
                {columnFilters[column] && (
                    <Button
                        color="link"
                        size="sm"
                        className="p-0"
                        onClick={(e) => {
                            e.stopPropagation();
                            clearColumnFilter(column);
                        }}
                        style={{ fontSize: '12px' }}
                    >
                        Clear filter
                    </Button>
                )}
            </div>
        </PopoverBody>
    );

    const renderTableHeader = () => (
        <tr
        onMouseEnter={(e) => {
            if (selectedElags.length === 0) {
                const checkbox = e.currentTarget.querySelector('.header-checkbox');
                if (checkbox) {
                    checkbox.style.opacity = '1';
                }
            }
        }}
        onMouseLeave={(e) => {
            if (selectedElags.length === 0) {
                const checkbox = e.currentTarget.querySelector('.header-checkbox');
                if (checkbox) {
                    checkbox.style.opacity = '0';
                }
            }
        }}
    >
        <th 
            className="header-checkbox"
            style={{
                textAlign: 'center', 
                width: '40px',
                opacity: selectedElags.length > 0 ? 1 : 0,
                transition: 'opacity 0.2s ease'
            }}
        >
                <Input 
                    type="checkbox" 
                    onChange={handleSelectAll}
                    checked={selectedElags.length === getFilteredStats().length && getFilteredStats().length > 0}
                />
            </th>
            <th style={{ 
                position: 'sticky', 
                left: 0, 
                background: 'white', 
                zIndex: 1,
                textAlign: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                    <span style={{ cursor: 'pointer' }} onClick={() => handleSort('elagId')}>
                        ELAG ID {sortColumn === 'elagId' && (sortDirection === 'asc' ? '▲' : '▼')}
                    </span>
                    <Button
                        id="filter-elagId"
                        className="filter-button"
                        style={{
                            ...styles.filterButton,
                            background: 'transparent',
                            border: 'none',
                            padding: '2px',
                            color: columnFilters.elagId ? '#0d6efd' : '#666'
                        }}
                    >
                        <i className="ri-filter-line" style={{ fontSize: '14px' }}></i>
                    </Button>
                    <UncontrolledPopover
                        placement="right"
                        target="filter-elagId"
                        isOpen={activeFilter === 'elagId'}
                        toggle={() => setActiveFilter(prev => prev === 'elagId' ? null : 'elagId')}
                        trigger="legacy"
                    >
                        {renderFilterPopover('elagId')}
                    </UncontrolledPopover>
                </div>
            </th>
            {columns.map(column => (
            <th key={column} style={{textAlign: 'center'}}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                    <span style={{ cursor: 'pointer' }} onClick={() => handleSort(column)}>
                        {column} {sortColumn === column && (sortDirection === 'asc' ? '▲' : '▼')}
                    </span>
                </div>
            </th>
        ))}
        </tr>
    );

    if (loading) {
        return (
            <div>
                <Table bordered striped>
                    <thead>
                        {renderTableHeader()}
                    </thead>
                    <tbody>
                        {[...Array(20)].map((_, item) => (
                            <tr key={item} className="table-row">
                                <td className="checkbox-cell" style={{
                                    ...styles.checkboxCell,
                                    opacity: 0
                                }}>
                                    <Input type="checkbox" disabled />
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



    const sortedStats = getFilteredStats().sort((a, b) => {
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

    if (!loading && sortedStats.length === 0) {
        return <NoDataFound />;
      }
    

    return (
        <div>
            <Table bordered striped>
                <thead>
                    {renderTableHeader()}
                </thead>
                <tbody>
                    {sortedStats.map(([elagId, stats]) => (
                        <tr 
                            key={elagId}
                            className="table-row"
                            onMouseEnter={(e) => {
                                if (selectedElags.length === 0) {
                                    const checkbox = e.currentTarget.querySelector('.checkbox-cell');
                                    if (checkbox) {
                                        checkbox.style.opacity = '1';
                                    }
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (selectedElags.length === 0) {
                                    const checkbox = e.currentTarget.querySelector('.checkbox-cell');
                                    if (checkbox) {
                                        checkbox.style.opacity = '0';
                                    }
                                }
                            }}
                        >
                            <td 
                                className="checkbox-cell"
                                style={{
                                    ...styles.checkboxCell,
                                    opacity: selectedElags.length > 0 ? 1 : 0
                                }}
                            >
                                <Input 
                                    type="checkbox"
                                    checked={selectedElags.includes(elagId)}
                                    onChange={() => handleCheckboxChange(elagId)}
                                />
                            </td>
                            <td style={{ 
                                position: 'sticky', 
                                left: 0, 
                                background: 'white', 
                                zIndex: 1, 
                                textAlign: 'center' 
                            }}>
                                {elagId}
                            </td>
                            {columns.map(column => (
                                <td key={column} style={{textAlign: 'center'}}>
                                    {stats[column]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
});

export default ElagStats;