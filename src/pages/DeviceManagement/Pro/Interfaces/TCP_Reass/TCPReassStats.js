import React, { useState, useEffect, forwardRef, useImperativeHandle,useRef } from 'react';
import axios from 'axios';
import { Table, Spinner, Input, PopoverBody, Popover } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCP_REASSEMBLY_STATS, CLEAR_TCP_REASSEMBLY_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import NoDataFound from '../../NoData';

const TCPReassStats = forwardRef(function TCPReassStats({ searchTerm, counterCleared, setCounterCleared, setIsClearing, setSelectedRowsCount }, ref) {
    const [tcpReassStats, setTcpReassStats] = useState({});
    const [loading, setLoading] = useState(false);
    const { id: deviceIpAddress } = useParams();
    const [selectedRows, setSelectedRows] = useState([]);
    let refreshInterval = 10;
    const [refreshing, setRefreshing] = useState(false);
    const [manualRefreshing, setManualRefreshing] = useState(false);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);
    const [filters, setFilters] = useState({
        field: '',
        value: ''
      });
      const [openPopover, setOpenPopover] = useState('');
      const fieldFilterRef = useRef(null);
      const valueFilterRef = useRef(null);
      
      // Add these handler functions after your existing functions
      const handleFilterChange = (field, value) => {
        setFilters(prev => ({
          ...prev,
          [field]: value
        }));
      };
      
      const togglePopover = (field) => {
        setOpenPopover(openPopover === field ? '' : field);
      };
      
      // Add click outside handler
      useEffect(() => {
        const handleClickOutside = (event) => {
          if (openPopover && 
              !event.target.closest('.popover') && 
              !event.target.closest('button')) {
            setOpenPopover('');
          }
        };
      
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
      }, [openPopover]);
      

    useEffect(() => {
        fetchTcpReassStats(false);
    }, []);

    useEffect(() => {
        let intervalId;
        if (refreshInterval !== null) {
            intervalId = setInterval(() => {
                fetchTcpReassStats(false);
            }, refreshInterval * 1000);
        }

        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [refreshInterval]);

    const fetchTcpReassStats = async (isManualRefresh = false) => {
        if (isManualRefresh) {
            setManualRefreshing(true);
        }
        try {
            const response = await axios.post(GET_TCP_REASSEMBLY_STATS, {
                deviceId: deviceIpAddress
            });
            setTcpReassStats(response || {});
        } catch (err) {
            setTcpReassStats({});
            toast.error('Failed to refresh TCP Reassembly statistics', { toastId: 'refresh-error', pauseOnFocusLoss: false });
        } finally {
            if (isManualRefresh) {
                setManualRefreshing(false);
            }
        }
    };

    const clearCounter = async () => {
        try {
            const payload = {
                deviceId: deviceIpAddress,
                isUpdate: true
            };

            selectedRows.forEach(field => {
                payload[field] = 0;
            });

            const response = await axios.post(CLEAR_TCP_REASSEMBLY_STATS, payload);
            if (response?.statusCode === 200) {
                // Check if all stats are selected
                const allStatsSelected = Object.keys(tcpReassStats).length === selectedRows.length;
                
                if (allStatsSelected) {
                    toast.success('All Stats cleared successfully', { toastId: 'clear-counter-success', pauseOnFocusLoss: false });
                } else {
                    // Show selected field names in toast
                    const selectedFields = selectedRows.join(', ');
                    toast.success(`${selectedFields} cleared successfully`, { toastId: 'clear-counter-success', pauseOnFocusLoss: false });
                }
                await fetchTcpReassStats(true);
                setSelectedRows([]);
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to clear TCP Reassembly statistics';
                toast.error(errorMessage, { toastId: 'clear-counter-error', pauseOnFocusLoss: false });
            }
        } catch (err) {
            toast.error('Failed to clear TCP Reassembly statistics', { toastId: 'clear-counter-error', pauseOnFocusLoss: false });
        } finally {
            setIsClearing(false);
        }
    };

    useEffect(() => {
        if (counterCleared) {
            clearCounter();
            setCounterCleared(false);
        }
    }, [counterCleared, setCounterCleared]);

    useImperativeHandle(ref, () => ({
        clearCounter,
        fetchTcpReassStats: () => fetchTcpReassStats(true)
    }));

    const handleRowSelect = (key) => {
        setSelectedRows(prev => {
            const newSelectedRows = prev.includes(key)
                ? prev.filter(item => item !== key)
                : [...prev, key];
            setSelectedRowsCount(newSelectedRows.length);
            return newSelectedRows;
        });
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allKeys = filteredStats.map(([key]) => key);
            setSelectedRows(allKeys);
            setSelectedRowsCount(allKeys.length);
        } else {
            setSelectedRows([]);
            setSelectedRowsCount(0);
        }
    };

    useEffect(() => {
        // Reset selected rows when search term changes
        setSelectedRows([]);
        setSelectedRowsCount(0);
    }, [searchTerm]);

    if (loading) 
        return (
        <div className="text-center">
            <Spinner color="primary" />
        </div>
      );

      const filteredStats = Object.entries(tcpReassStats)
      .filter(([key, value]) => {
        // Check if matches field filter
        const fieldMatch = filters.field ? 
          key.toLowerCase().includes(filters.field.toLowerCase()) : 
          true;
    
        // Check if matches value filter
        const valueMatch = filters.value ? 
          value.toString().toLowerCase().includes(filters.value.toLowerCase()) : 
          true;
    
        // Check if matches search term
        const searchMatch = searchTerm ? 
          key.toLowerCase().includes(searchTerm.toLowerCase()) ||
          value.toString().toLowerCase().includes(searchTerm.toLowerCase()) : 
          true;
    
        return fieldMatch && valueMatch && searchMatch;
      })
      .sort((a, b) => a[0].localeCompare(b[0]));
    

      if(tcpReassStats && Object.keys(tcpReassStats).length === 0) {
        return (
           <NoDataFound/>
        );
    }

      return (
        <React.Fragment>
            <div>
                {manualRefreshing && (
                    <div className="text-center mb-3">
                        <Spinner color="primary" />
                    </div>
                )}
              
                <div style={{ height: '390px', overflowY: 'auto' }}>
                    <Table bordered hover>
                        <thead>
                            <tr
                               onMouseEnter={() => setIsHeaderHovered(true)}
                               onMouseLeave={() => setIsHeaderHovered(false)}
                            >
                                <th style={{width: '50px'}} className="text-center">
                                {(isHeaderHovered || selectedRows.length > 0) && (
                <Input 
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={selectedRows.length === filteredStats.length && filteredStats.length > 0}
                    indeterminate={selectedRows.length > 0 && selectedRows.length < filteredStats.length}
                />
            )}
                                </th>
                                <th>
                                <div className="d-flex align-items-center justify-content-center">
                                    Field
                                    <button
                                        ref={fieldFilterRef}
                                        className="btn  btn-sm p-0 ms-2"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            togglePopover('field');
                                        }}
                                    >
                                        <i className="ri-filter-line"></i>
                                    </button>
                                    <Popover
                                        isOpen={openPopover === 'field'}
                                        target={fieldFilterRef}
                                        toggle={() => togglePopover('field')}
                                        trigger="legacy"
                                        placement="right"
                                    >
                                        <PopoverBody>
                                            <Input
                                                type="text"
                                                placeholder="Filter fields..."
                                                value={filters.field}
                                                onChange={(e) => handleFilterChange('field', e.target.value)}
                                                autoFocus
                                            />
                                        </PopoverBody>
                                    </Popover>
                                </div>
                            </th>
                            <th>
                                <div className="d-flex align-items-center justify-content-center">
                                    Value
                                    <button
                                        ref={valueFilterRef}
                                        className="btn  btn-sm p-0 ms-2"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            togglePopover('value');
                                        }}
                                    >
                                        <i className="ri-filter-line"></i>
                                    </button>
                                    <Popover
                                        isOpen={openPopover === 'value'}
                                        target={valueFilterRef}
                                        toggle={() => togglePopover('value')}
                                        trigger="legacy"
                                        placement="right"
                                    >
                                        <PopoverBody>
                                            <Input
                                                type="text"
                                                placeholder="Filter values..."
                                                value={filters.value}
                                                onChange={(e) => handleFilterChange('value', e.target.value)}
                                                autoFocus
                                            />
                                        </PopoverBody>
                                    </Popover>
                                </div>
                            </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStats.map(([key, value], index) => (
                                <tr 
                                    key={key}
                                    onMouseEnter={() => setHoveredRow(key)}
                                    onMouseLeave={() => setHoveredRow(null)}
                                >
                                    <td className="text-center" style={{ width: '40px', minWidth: '40px' }}>
                                        {/* Show checkbox only on hover OR if any row is selected */}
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
        </React.Fragment>
    );
});

export default TCPReassStats;
