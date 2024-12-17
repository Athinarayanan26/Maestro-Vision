import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Table, Input, Spinner, Popover, PopoverBody } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_CONFIG, UPDATE_TCPIP_STACK_CONFIG } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import Select from 'react-select';
import NoDataFound from '../../NoData';

const TCPIP_Config = React.forwardRef((props, ref) => {
    const [serviceData, setServiceData] = useState({});
    const [originalData, setOriginalData] = useState({});
    const [loading, setLoading] = useState(true);
    const [selectedRows, setSelectedRows] = useState([]);
    const [editedValues, setEditedValues] = useState({});
    const [hoveredRow, setHoveredRow] = useState(null);
    const [selectAll, setSelectAll] = useState(false);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const [openPopover, setOpenPopover] = useState('');
    const [filters, setFilters] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const filterRefs = useRef({});
    const deviceId = useParams().id;
    const [headerHovered, setHeaderHovered] = useState(false);

    const tableHeaders = [
        'Interface',
        'Server Ip List',
        'Promiscuous',
        'Tcpip Stack On',
        'Mac Addr',
        'Tcp Ulp Name',
        'Tcp Ulp Listen Port'
    ];

    useEffect(() => {
        fetchData();
    }, [deviceId]);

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

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.post(GET_TCPIP_STACK_CONFIG, {
                deviceId: deviceId
            });
            setServiceData(response?.tcpip || {});
            setOriginalData(response?.tcpip || {});
            initializeFilters();
        } catch (error) {
            console.error('Error fetching data:', error);
            setServiceData({});
            setOriginalData({});
        } finally {
            setLoading(false);
        }
    };

    const initializeFilters = () => {
        const newFilters = {
            interface: '',
            serverIpList: '',
            macAddr: '',
            tcpUlpName: '',
            tcpUlpListenPort: ''
        };
        setFilters(newFilters);
    };

    const handleFilterChange = (field, value) => {
        setFilters(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const togglePopover = (field) => {
        setOpenPopover(openPopover === field ? '' : field);
    };

    const handleRowSelect = (interfaceId) => {
        setSelectedRows(prev => {
            if (prev.includes(interfaceId)) {
                return prev.filter(id => id !== interfaceId);
            }
            return [...prev, interfaceId];
        });
    };

    const handleSelectAll = (e) => {
        setSelectAll(e.target.checked);
        if (e.target.checked && serviceData && Object.keys(serviceData).length > 0) {
            setSelectedRows(Object.keys(serviceData));
        } else {
            setSelectedRows([]);
        }
    };

    const handleInputChange = (interfaceId, field, value) => {
        setEditedValues(prev => ({
            ...prev,
            [interfaceId]: {
                ...(prev[interfaceId] || {}),
                [field]: value
            }
        }));
    };

    const handleSaveAll = async () => {
        if (selectedRows.length === 0) return;

        setIsSaving(true);
        try {
            const updatedData = {};
            selectedRows.forEach(interfaceId => {
                updatedData[interfaceId] = {
                    ...serviceData[interfaceId],
                    ...editedValues[interfaceId]
                };
            });

            const response = await axios.post(UPDATE_TCPIP_STACK_CONFIG, {
                deviceId: deviceId,
                isUpdate: true,
                tcpip: updatedData
            });

            if (response?.statusCode === 200) {
                toast.success(response?.message || 'Changes saved successfully', { id: "tcpip-save-success", pauseOnFocusLoss: false });
                await fetchData();
                setSelectedRows([]);
                setEditedValues({});
            } else {
                toast.error(response?.message || 'Failed to save changes', { id: "tcpip-save-error", pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error saving changes:', error);
            toast.error(error?.message || 'Failed to save changes', { id: "tcpip-save-error", pauseOnFocusLoss: false });
        } finally {
            setIsSaving(false);
        }
    };

    const handleSort = (key) => {
        setSortConfig(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'ascending' ? 'descending' : 'ascending'
        }));
    };

    React.useImperativeHandle(ref, () => ({
        handleSaveAll,
        fetchData
    }));

    const renderInputField = (interfaceId, field, value) => {
        const isSelected = selectedRows.includes(interfaceId);
        const currentValue = editedValues[interfaceId]?.[field] ?? value;

        if (!isSelected) {
            return renderDisplayValue(field, value);
        }

        switch (field) {
            case 'Server Ip List': {
                const ipListString = Array.isArray(currentValue) ? currentValue.join('\n') : '';
                return (
                    <Input
                        type="textarea"
                        value={ipListString}
                        onChange={(e) => {
                            const newIpList = e.target.value.split('\n').filter(ip => ip.trim());
                            handleInputChange(interfaceId, field, newIpList);
                        }}
                        placeholder="Enter IP addresses (one per line)..."
                        disabled={isSaving}
                        style={{ minHeight: '100px' }}
                    />
                );
            }

            case 'Promiscuous':
            case 'Tcpip Stack On': {
                return (
                    <Select
                        options={[
                            { value: true, label: 'True' },
                            { value: false, label: 'False' }
                        ]}
                        value={{ value: currentValue, label: currentValue.toString() }}
                        onChange={(option) => handleInputChange(interfaceId, field, option.value)}
                        isDisabled={isSaving}
                    />
                );
            }

            case 'Tcp Ulp Listen Port': {
                return (
                    <Input
                        type="number"
                        value={currentValue}
                        onChange={(e) => handleInputChange(interfaceId, field, parseInt(e.target.value))}
                        onFocus={(e) => e.target.addEventListener("wheel", function(e) { e.preventDefault() }, { passive: false })}
                        min="0"
                        max="65535"
                        disabled={isSaving}
                    />
                );
            }

            default: {
                return (
                    <Input
                        type="text"
                        value={currentValue}
                        onChange={(e) => handleInputChange(interfaceId, field, e.target.value)}
                        disabled={isSaving}
                    />
                );
            }
        }
    };

    const renderDisplayValue = (field, value) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }

        if (field === 'Server Ip List') {
            return Array.isArray(value) ? (
                <ul className="list-unstyled mb-0">
                    {value.map((ip, index) => (
                        <li key={index}>{ip}</li>
                    ))}
                </ul>
            ) : <span>N/A</span>;
        }

        return <span>{value.toString()}</span>;
    };

    const getFilteredAndSortedData = () => {
        if (!serviceData) return [];

        let filteredData = Object.entries(serviceData).filter(([interfaceId, data]) => {
            return Object.entries(filters).every(([field, filterValue]) => {
                if (!filterValue) return true;
                if (field === 'interface') return interfaceId.toLowerCase().includes(filterValue.toLowerCase());
                const value = data[field];
                return value && value.toString().toLowerCase().includes(filterValue.toLowerCase());
            });
        });

        if (sortConfig.key) {
            filteredData.sort(([aId, aData], [bId, bData]) => {
                const aValue = sortConfig.key === 'interface' ? aId : aData[sortConfig.key];
                const bValue = sortConfig.key === 'interface' ? bId : bData[sortConfig.key];
                
                if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }

        return filteredData;
    };

    return (
        <div className="table-responsive">
            <Table bordered striped className="mb-0">
                <thead>
                    <tr>
                        <th 
                            style={{ width: '40px', minWidth: '40px' }}
                            onMouseEnter={() => setHeaderHovered(true)}
                            onMouseLeave={() => setHeaderHovered(false)}
                        >
                            {(headerHovered || selectedRows.length > 0) && (
                                <Input
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={handleSelectAll}
                                />
                            )}
                        </th>
                        {tableHeaders.map((header, index) => (
                            <th key={index} className="text-center">
                                <div className="d-flex align-items-center justify-content-center">
                                    <span onClick={() => handleSort(header)} style={{ cursor: 'pointer' }}>
                                        {header} {sortConfig.key === header && (sortConfig.direction === 'ascending' ? '▲' : '▼')}
                                    </span>
                                    {!['Promiscuous', 'Tcpip Stack On'].includes(header) && (
                                        <>
                                            <button
                                                ref={el => filterRefs.current[header] = el}
                                                className="btn btn-sm p-0 ms-2"
                                                onClick={() => togglePopover(header)}
                                            >
                                                <i className="ri-filter-line"></i>
                                            </button>
                                            <Popover
                                                isOpen={openPopover === header}
                                                target={() => filterRefs.current[header]}
                                                toggle={() => togglePopover(header)}
                                                trigger="legacy"
                                                placement="right"
                                            >
                                                <PopoverBody>
                                                    <Input
                                                        type="text"
                                                        placeholder={`Filter ${header}...`}
                                                        value={filters[header.toLowerCase()] || ''}
                                                        onChange={(e) => handleFilterChange(header.toLowerCase(), e.target.value)}
                                                        autoFocus
                                                    />
                                                </PopoverBody>
                                            </Popover>
                                        </>
                                    )}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {loading && (
                        <tr>
                            <td colSpan={tableHeaders.length + 1} className="text-center">
                                <Spinner color="primary" />
                            </td>
                        </tr>
                    )}
                    {!serviceData || Object.keys(serviceData).length === 0 ? (
                        <tr>
                            <td colSpan={tableHeaders.length + 1}>
                                <NoDataFound />
                            </td>
                        </tr>
                    ) : (
                        getFilteredAndSortedData().map(([interfaceId, data]) => (
                            <tr
                                key={interfaceId}
                                onMouseEnter={() => setHoveredRow(interfaceId)}
                                onMouseLeave={() => setHoveredRow(null)}
                                style={{
                                    backgroundColor: hoveredRow === interfaceId ? 'rgba(0, 0, 0, 0.02)' : 'transparent'
                                }}
                            >
                                <td style={{ width: '40px', minWidth: '40px' }} className="align-middle">
                                    {(hoveredRow === interfaceId || selectedRows.length > 0) && (
                                        <Input
                                            type="checkbox"
                                            checked={selectedRows.includes(interfaceId)}
                                            onChange={() => handleRowSelect(interfaceId)}
                                        />
                                    )}
                                </td>
                                <td className="align-middle">{interfaceId}</td>
                                {Object.entries(data).map(([field, value]) => (
                                    <td key={field} className="align-middle">
                                        {renderInputField(interfaceId, field, value)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>
        </div>
    );
});

TCPIP_Config.displayName = 'TCPIP_Config';

export default TCPIP_Config;