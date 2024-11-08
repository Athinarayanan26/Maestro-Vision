import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Table, Input, Spinner, Popover, PopoverBody } from 'reactstrap';
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_CONFIG, UPDATE_TCPIP_STACK_CONFIG } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import CreatableSelect from 'react-select/creatable';
import Select from 'react-select';
import NoDataFound from '../../NoData';

const TCPIP_Config = React.forwardRef((props, ref) => {
    const [serviceData, setServiceData] = useState(null);
    const [originalData, setOriginalData] = useState(null);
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

    useEffect(() => {
        fetchData();
    }, [deviceId]);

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

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.post(GET_TCPIP_STACK_CONFIG, {
                deviceId: deviceId
            });
            setServiceData(response?.tcpip || {});
            setOriginalData(response?.tcpip || {});
            initializeFilters(response?.tcpip || {});
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Failed to fetch TCPIP configuration');
        } finally {
            setLoading(false);
        }
    };

    const initializeFilters = (data) => {
        if (!data || Object.keys(data).length === 0) return;
        const firstInterface = Object.values(data)[0];
        const filterFields = Object.keys(firstInterface);
        const newFilters = {
            interfaceId: '',
            ...filterFields.reduce((acc, field) => ({ ...acc, [field]: '' }), {})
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
        if (e.target.checked) {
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
                toast.success('Changes saved successfully');
                await fetchData();
                setSelectedRows([]);
                setEditedValues({});
            } else {
                toast.error(response.message, { id: "tcpip-save-error", pauseOnFocusLoss: false });
            }
        } catch (error) {
            console.error('Error saving changes:', error);
            toast.error(error.message || 'Failed to save changes');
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

        let ipList;
        let options;

        switch (field) {
            case 'Server Ip List':
                ipList = Array.isArray(currentValue) ? currentValue : 
                    (currentValue ? JSON.parse(currentValue.replace(/'/g, '"')) : []);
                return (
                    <CreatableSelect
                        isMulti
                        value={ipList.map(ip => ({ value: ip, label: ip }))}
                        onChange={(selectedOptions) => {
                            const newIpList = selectedOptions ? selectedOptions.map(option => option.value) : [];
                            handleInputChange(interfaceId, field, newIpList);
                        }}
                        placeholder="Enter IP addresses..."
                        isClearable
                        isDisabled={isSaving}
                    />
                );

            case 'Promiscuous':
            case 'Tcpip Stack On':
                options = [
                    { value: true, label: 'True' },
                    { value: false, label: 'False' }
                ];
                return (
                    <Select
                        options={options}
                        value={{ value: currentValue, label: currentValue.toString() }}
                        onChange={(option) => handleInputChange(interfaceId, field, option.value)}
                        isDisabled={isSaving}
                    />
                );

            case 'Tcp Ulp Listen Port':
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

            default:
                return (
                    <Input
                        type="text"
                        value={currentValue}
                        onChange={(e) => handleInputChange(interfaceId, field, e.target.value)}
                        disabled={isSaving}
                    />
                );
        }
    };

    const renderDisplayValue = (field, value) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }

        if (field === 'Server Ip List') {
            try {
                const ipList = Array.isArray(value) ? value : JSON.parse(value.replace(/'/g, '"'));
                return (
                    <ul className="list-unstyled mb-0">
                        {ipList.map((ip, index) => (
                            <li key={index}>{ip}</li>
                        ))}
                    </ul>
                );
            } catch (error) {
                return <span>{value.toString()}</span>;
            }
        }

        return <span>{value.toString()}</span>;
    };

    const getFilteredAndSortedData = () => {
        let filteredData = Object.entries(serviceData || {}).filter(([interfaceId, data]) => {
            // Check interface ID filter
            if (filters.interfaceId && !interfaceId.toLowerCase().includes(filters.interfaceId.toLowerCase())) {
                return false;
            }

            // Check all other filters
            return Object.entries(filters).every(([field, filterValue]) => {
                if (field === 'interfaceId' || !filterValue) return true;
                const value = data[field];
                return value && value.toString().toLowerCase().includes(filterValue.toLowerCase());
            });
        });

        if (sortConfig.key) {
            filteredData.sort(([aId, aData], [bId, bData]) => {
                const aValue = sortConfig.key === 'interfaceId' ? aId : aData[sortConfig.key];
                const bValue = sortConfig.key === 'interfaceId' ? bId : bData[sortConfig.key];
                
                if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }

        return filteredData;
    };


    if (loading) {
        return (
            <div className="d-flex justify-content-center p-4">
                <Spinner color="primary" />
            </div>
        );
    }

    if (!serviceData || Object.keys(serviceData).length === 0) {
        return <NoDataFound />;
    }

    
   


    return (
        <div className="table-responsive">
            <Table bordered striped className="mb-0">
                <thead>
                    <tr
                        onMouseEnter={() => setHoveredRow('header')}
                        onMouseLeave={() => setHoveredRow(null)}
                        style={{
                            backgroundColor: hoveredRow === 'header' ? 'rgba(0, 0, 0, 0.02)' : 'transparent',
                            transition: 'background-color 0.2s ease'
                        }}
                    >
                        <th style={{ width: '40px', minWidth: '40px' }}>
                            <Input
                                type="checkbox"
                                checked={selectAll}
                                onChange={handleSelectAll}
                                style={{
                                    opacity: hoveredRow === 'header' || selectedRows.length > 0 ? 1 : 0,
                                    transition: 'opacity 0.2s ease'
                                }}
                            />
                        </th>
                        <th>
                            <div className="d-flex align-items-center justify-content-center">
                                <span onClick={() => handleSort('interfaceId')} style={{ cursor: 'pointer' }}>
                                    Interface {sortConfig.key === 'interfaceId' && (sortConfig.direction === 'ascending' ? '▲' : '▼')}
                                </span>
                                <button
                                    ref={el => filterRefs.current['interfaceId'] = el}
                                    className="btn btn-sm p-0 ms-2"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        togglePopover('interfaceId');
                                    }}
                                >
                                    <i className="ri-filter-line"></i>
                                </button>
                                <Popover
                                    isOpen={openPopover === 'interfaceId'}
                                    target={() => filterRefs.current['interfaceId']}
                                    toggle={() => togglePopover('interfaceId')}
                                    trigger="legacy"
                                    placement="right"
                                >
                                    <PopoverBody>
                                        <Input
                                            type="text"
                                            placeholder="Filter Interface..."
                                            value={filters.interfaceId || ''}
                                            onChange={(e) => handleFilterChange('interfaceId', e.target.value)}
                                            autoFocus
                                        />
                                    </PopoverBody>
                                </Popover>
                            </div>
                        </th>
                        {Object.entries(serviceData[Object.keys(serviceData)[0]] || {}).map(([field]) => (
                            <th key={field}>
                                <div className="d-flex align-items-center justify-content-center">
                                    <span onClick={() => handleSort(field)} style={{ cursor: 'pointer' }}>
                                        {field} {sortConfig.key === field && (sortConfig.direction === 'ascending' ? '▲' : '▼')}
                                    </span>
                                    {!['Promiscuous', 'Tcpip Stack On'].includes(field) && (
                                        <>
                                            <button
                                                ref={el => filterRefs.current[field] = el}
                                                className="btn btn-sm p-0 ms-2"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    togglePopover(field);
                                                }}
                                            >
                                                <i className="ri-filter-line"></i>
                                            </button>
                                            <Popover
                                                isOpen={openPopover === field}
                                                target={() => filterRefs.current[field]}
                                                toggle={() => togglePopover(field)}
                                                trigger="legacy"
                                                placement="right"
                                            >
                                                <PopoverBody>
                                                    <Input
                                                        type="text"
                                                        placeholder={`Filter ${field}...`}
                                                        value={filters[field] || ''}
                                                        onChange={(e) => handleFilterChange(field, e.target.value)}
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
                    {getFilteredAndSortedData().map(([interfaceId, data]) => (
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
                            <td className="align-middle"></td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
});

TCPIP_Config.displayName = 'TCPIP_Config';

export default TCPIP_Config;