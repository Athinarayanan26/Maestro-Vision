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
import { ipReassemblyStyles } from '../../CommonStyle';
import { useDeviceManagement } from '../../../Context/DeviceManagementContext';

const IPReass = () => {
    document.title = "MV-NMS | IP Reassembly";
    const { isAdmin } = useDeviceManagement();
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedRows, setSelectedRows] = useState([]);
    const [clearingStats, setClearingStats] = useState(false);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [activeFilter, setActiveFilter] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);

    const [columnFilters, setColumnFilters] = useState({
        field: ''
    });

    const deviceId = useParams().id;

    const staticFields = [
        'Ip Reass Fail',
        'Ip Reass Fail Too Large',
        'Ip Reass Fail Too Many',
        'Ip Reass Peak Size',
        'Ip Reass Pkt Fail',
        'Ip Reass Pkt Success',
        'Ip Reass Pkts Inner',
        'Ip Reass Pkts Outer',
        'Ip Reass Success',
        'Ip Reass Timer Submit',
        'Ip Reass Timer Delete',
        'Ip Reass Timer Timeout'
    ];

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(GET_IP_REASSEMBLY_STATS, {
                deviceId: deviceId
            });
            setData(response || {});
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
            const allKeys = filteredData.map(field => field);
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
                if (selectedRows.length === staticFields.length) {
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



    const filteredData = staticFields.filter(field => {
        const fieldMatch = columnFilters.field ?
            field.toLowerCase().includes(columnFilters.field.toLowerCase()) :
            true;
        return fieldMatch;
    });

    return (
        <div>
            <Row className="mb-3 mt-2">
                <Col className="text-end">
                    <div style={ipReassemblyStyles.toolbar}>
                        {/* Refresh Button */}
                        <Button
                            id="refreshButton"
                            onClick={fetchData}
                            disabled={refreshing}
                            style={ipReassemblyStyles.refreshButton}
                        >
                            {refreshing ? (
                                <Spinner size="sm" style={ipReassemblyStyles.spinner} />
                            ) : (
                                <i className="ri-refresh-line" style={ipReassemblyStyles.icon}></i>
                            )}
                        </Button>
                        <UncontrolledTooltip placement="bottom" target="refreshButton">
                            Refresh Stats
                        </UncontrolledTooltip>
                        {isAdmin && (
                            <>
                                {/* Clear Stats Button */}
                                <Button
                                    id="clearStatsBtn"
                                    onClick={clearStats}
                                    disabled={selectedRows.length === 0 || clearingStats}
                                    style={{
                                        ...ipReassemblyStyles.clearButton,
                                        opacity: clearingStats ? 0.6 : 1
                                    }}
                                >
                                    {clearingStats ? (
                                        <Spinner size="sm" style={ipReassemblyStyles.spinner} />
                                    ) : (
                                        <i className="ri-eraser-line" style={ipReassemblyStyles.icon}></i>
                                    )}
                                </Button>
                                <UncontrolledTooltip placement="bottom" target="clearStatsBtn">
                                    Clear Selected Stats
                                </UncontrolledTooltip>
                            </>
                        )}
                    </div>
                </Col>
            </Row>

            <div style={ipReassemblyStyles.container}>
                <Table bordered hover>
                    <thead>
                        <tr
                            onMouseEnter={() => setIsHeaderHovered(true)}
                            onMouseLeave={() => setIsHeaderHovered(false)}
                        >
                            <th style={ipReassemblyStyles.headerCheckbox} className="text-center">
                                <Input
                                    type="checkbox"
                                    onChange={handleSelectAll}
                                    checked={selectedRows.length === filteredData.length && filteredData.length > 0}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < filteredData.length}
                                    style={{
                                        opacity: isHeaderHovered || selectedRows.length > 0 ? 1 : 0,
                                        ...ipReassemblyStyles.checkboxTransition
                                    }}
                                />
                            </th>
                            <th style={{textAlign:"center"}}>
                                <div style={{ display: 'flex', alignItems: 'center',justifyContent:'center', gap: '4px' }}>
                                    <span>Field</span>
                                    <button
                                        id="filter-field"
                                        style={{
                                            ...ipReassemblyStyles.filterButton,
                                            color: columnFilters.field ? '#0d6efd' : '#666'
                                        }}
                                        onClick={() => setActiveFilter(prev => prev === 'field' ? null : 'field')}
                                    >
                                        <i className="ri-filter-line" style={ipReassemblyStyles.icon}></i>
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
                            <th style={{textAlign:'center'}}>Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((field) => (
                            <tr
                                key={field}
                                onMouseEnter={() => setHoveredRow(field)}
                                onMouseLeave={() => setHoveredRow(null)}
                            >
                                <td className="text-center">
                                    {(hoveredRow === field || selectedRows.length > 0) && (
                                        <Input
                                            type="checkbox"
                                            checked={selectedRows.includes(field)}
                                            onChange={() => handleRowSelect(field)}
                                        />
                                    )}
                                </td>
                                <td>{field}</td>
                                {loading ? (
                                    <td><Spinner style={ipReassemblyStyles.spinner} /></td>
                                ) : (
                                    <td style={{textAlign:'center'}}>{data[field] || 0}</td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export default IPReass;