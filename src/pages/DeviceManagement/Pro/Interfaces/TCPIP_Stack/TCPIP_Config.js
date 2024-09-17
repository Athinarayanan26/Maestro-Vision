import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_CONFIG, UPDATE_TCPIP_STACK_CONFIG } from '../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input, Collapse } from 'reactstrap';
import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import { toast, ToastContainer } from 'react-toastify';

const TCPIP_Config = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editedValues, setEditedValues] = useState({});
    const deviceId = useParams().id;
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
    const [highlightedRow, setHighlightedRow] = useState(null);
    const [highlightedColumn, setHighlightedColumn] = useState(null);
    const [highlightedCell, setHighlightedCell] = useState({ row: null, column: null });
    const [expandedIpLists, setExpandedIpLists] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCPIP_STACK_CONFIG, {
                    deviceId: deviceId
                })
                setServiceData(response)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching data:', error)
                setError(error)
                setLoading(false)
            }
        }

        fetchData()
    }, [deviceId])

    if (loading) return (
        <div className='d-flex flex-column'>
            <Placeholder animation="glow">
                <Placeholder style={{ width: '33%' }} />&nbsp;
                <Placeholder style={{ width: '33%' }} />&nbsp;
                <Placeholder style={{ width: '33%' }} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{ width: '33%' }} />&nbsp;
                <Placeholder style={{ width: '33%' }} />&nbsp;
                <Placeholder style={{ width: '33%' }} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{ width: '33%' }} />&nbsp;
                <Placeholder style={{ width: '33%' }} />&nbsp;
                <Placeholder style={{ width: '33%' }} />&nbsp;
            </Placeholder>
        </div>
    );
    if (!serviceData || !serviceData.Id) return (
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

    const renderCell = (value, rowIndex, columnName) => {
        const isHighlighted =
            rowIndex === highlightedRow ||
            columnName === highlightedColumn ||
            (highlightedCell.row === rowIndex && highlightedCell.column === columnName);

        const cellStyle = {
            backgroundColor: isHighlighted ? '#e4f05e' : 'white',
            cursor: 'pointer'
        };

        if (value === null || value === undefined) {
            return <span style={cellStyle} onClick={() => handleCellClick(rowIndex, columnName)}>N/A</span>;
        }
        if (Array.isArray(value)) {
            return (
                <ul style={cellStyle} onClick={() => handleCellClick(rowIndex, columnName)}>
                    {value.map((item, index) => (
                        <li key={index}>{highlightText(item)}</li>
                    ))}
                </ul>
            );
        }
        return <span style={cellStyle} onClick={() => handleCellClick(rowIndex, columnName)}>{highlightText(value.toString())}</span>;
    };

    const handleCellClick = (rowIndex, columnName) => {
        setHighlightedCell({ row: rowIndex, column: columnName });
    };

    const handleRowHover = (rowIndex) => {
        setHighlightedRow(rowIndex);
    };

    const handleColumnHover = (columnName) => {
        setHighlightedColumn(columnName);
    };

    const handleEdit = (id) => {
        setEditingId(id);
        setEditedValues(serviceData.Id[id]);
    };

    const handleInputChange = (key, value) => {
        setEditedValues(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = async (id) => {
        console.log('Saving changes for interface:', id);
        try {
            const updateData = {
                "isUpdate": true,
                "deviceId": deviceId,
                "interfaceId": id,
                "Mac Address": editedValues["Mac Addr"] || serviceData.Id[id]["Mac Addr"],
                "Promiscuous": editedValues["Promiscuous"] || serviceData.Id[id]["Promiscuous"],
                "Server Ip List": Array.isArray(editedValues["Server Ip List"]) ? editedValues["Server Ip List"] : 
                                  (editedValues["Server Ip List"] ? JSON.parse(editedValues["Server Ip List"]) : []) || 
                                  (Array.isArray(serviceData.Id[id]["Server Ip List"]) ? serviceData.Id[id]["Server Ip List"] : 
                                  (serviceData.Id[id]["Server Ip List"] ? JSON.parse(serviceData.Id[id]["Server Ip List"]) : [])),
                "Tcp Ulp Listen Port": editedValues["Tcp Ulp Listen Port"] || serviceData.Id[id]["Tcp Ulp Listen Port"],
                "Tcp Ulp Name": editedValues["Tcp Ulp Name"] || serviceData.Id[id]["Tcp Ulp Name"],
                "Tcpip Stack On": editedValues["Tcpip Stack On"] || serviceData.Id[id]["Tcpip Stack On"]
            };

            console.log('Sending update request with data:', updateData);
            const response = await axios.post(UPDATE_TCPIP_STACK_CONFIG, updateData);
            console.log('Received response:', response);

            if (response.status === 200) {
                setServiceData(prevData => ({
                    ...prevData,
                    Id: {
                        ...prevData.Id,
                        [id]: {
                            ...prevData.Id[id],
                            ...editedValues
                        }
                    }
                }));
                toast.success('Changes saved successfully!');
                setEditingId(null);
                setEditedValues({});
            } else {
                throw new Error('Unexpected response status: ' + response.status);
            }
        } catch (error) {
            console.error('Error updating data:', error);
            if (error.response) {
                console.error('Response data:', error.response.data);
                console.error('Response status:', error.response.status);
                console.error('Response headers:', error.response.headers);
            } else if (error.request) {
                console.error('No response received:', error.request);
            } else {
                console.error('Error setting up request:', error.message);
            }
            toast.error('Error saving changes. Please try again.');
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditedValues({});
    };

    const toggleIpList = (interfaceName) => {
        setExpandedIpLists(prev => ({
            ...prev,
            [interfaceName]: !prev[interfaceName]
        }));
    };

    const renderEditableCell = (id, key, value, rowIndex) => {
        if (editingId === id) {
            if (key === 'Server Ip List') {
                let ipList = [];
                try {
                    ipList = Array.isArray(value) ? value : (value ? JSON.parse(value.replace(/'/g, '"')) : []);
                } catch (error) {
                    console.error('Error parsing Server Ip List:', error);
                    ipList = value ? value.replace(/^\[|\]$/g, '').split(',').map(ip => ip.trim()) : [];
                }
                const options = ipList.map(ip => ({ value: ip, label: ip }));
                return (
                    <CreatableSelect
                        isMulti
                        value={options}
                        onChange={(selectedOptions) => {
                            const newIpList = selectedOptions.map(option => option.value);
                            handleInputChange(key, newIpList);
                        }}
                    />
                );
            } else if (key === 'Promiscuous' || key === 'Tcpip Stack On') {
                const options = [
                    { value: true, label: 'True' },
                    { value: false, label: 'False' }
                ];
                return (
                    <Select
                        options={options}
                        value={options.find(option => option.value === editedValues[key])}
                        onChange={(selectedOption) => handleInputChange(key, selectedOption.value)}
                    />
                );
            } else if (key === 'Mac Addr') {
                return (
                    <Input
                        type="text"
                        value={editedValues[key] || ''}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                    />
                );
            } else if (key === 'Tcp Ulp Listen Port') {
                return (
                    <Input
                        type="number"
                        value={editedValues[key] !== undefined ? editedValues[key] : ''}
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        onChange={(e) => handleInputChange(key, e.target.value !== '' ? parseInt(e.target.value) : '')}
                        min="0"
                        max="65535"
                    />
                );
            } else {
                return (
                    <Input
                        type="text"
                        value={editedValues[key] || ''}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                    />
                );
            }
        }
        if (key === 'Server Ip List') {
            if (value === '[]' || value === '' || value === '""') {
                return <span>N/A</span>;
            }
            try {
                const ipList = Array.isArray(value) ? value : JSON.parse(value.replace(/'/g, '"'));
                if (Array.isArray(ipList) && ipList.length > 0) {
                    return (
                        <div>
                            <Button color="link" onClick={() => toggleIpList(id)}>
                                {expandedIpLists[id] ? 'Collapse' : 'Expand'} IP List
                            </Button>
                            <Collapse isOpen={expandedIpLists[id]}>
                                <ul>
                                    {ipList.map((ip, index) => (
                                        <li key={index}>{ip}</li>
                                    ))}
                                </ul>
                            </Collapse>
                        </div>
                    );
                } else {
                    return <span>N/A</span>;
                }
            } catch {
                return <span>{value.replace(/^\[|\]$/g, '').split(',').join(', ')}</span>;
            }
        }
        return renderCell(value, rowIndex, key);
    };

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const renderTable = (data) => {
        if (!data || typeof data !== 'object' || !data.Id || typeof data.Id !== 'object') return null;

        const interfaces = Object.keys(data.Id);
        if (interfaces.length === 0) return null;

        const columns = Object.keys(data.Id[interfaces[0]]);

        let filteredInterfaces = interfaces.filter(interfaceName =>
            interfaceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            Object.values(data.Id[interfaceName]).some(value =>
                value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
            )
        );

        if (sortConfig.key !== null) {
            filteredInterfaces.sort((a, b) => {
                if (sortConfig.key === 'Interface') {
                    return sortConfig.direction === 'ascending'
                        ? a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
                        : b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' });
                } else {
                    const aValue = data.Id[a][sortConfig.key];
                    const bValue = data.Id[b][sortConfig.key];
                    if (typeof aValue === 'number' && typeof bValue === 'number') {
                        return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
                    } else {
                        return sortConfig.direction === 'ascending'
                            ? String(aValue).localeCompare(String(bValue), undefined, { numeric: true, sensitivity: 'base' })
                            : String(bValue).localeCompare(String(aValue), undefined, { numeric: true, sensitivity: 'base' });
                    }
                }
            });
        }

        return (
            <div>
                <ToastContainer/>
                <Table bordered>
                    <thead>
                        <tr>
                            <th
                                onClick={() => requestSort('Interface')}
                                onMouseEnter={() => handleColumnHover('Interface')}
                                onMouseLeave={() => handleColumnHover(null)}
                                style={{ position: 'sticky', left: 0, zIndex: 2, backgroundColor: 'white', cursor: 'pointer' }}
                            >
                                Interface
                                {sortConfig.key === 'Interface' && (
                                    <span>{sortConfig.direction === 'ascending' ? ' ▲' : ' ▼'}</span>
                                )}
                            </th>
                            {columns.map(column => (
                                <th
                                    key={column}
                                    onClick={() => requestSort(column)}
                                    onMouseEnter={() => handleColumnHover(column)}
                                    onMouseLeave={() => handleColumnHover(null)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {column}
                                    {sortConfig.key === column && (
                                        <span>{sortConfig.direction === 'ascending' ? ' ▲' : ' ▼'}</span>
                                    )}
                                </th>
                            ))}
                            <th style={{ position: 'sticky', right: 0, zIndex: 2, backgroundColor: 'white' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInterfaces.map((interfaceName, rowIndex) => (
                            <tr
                                key={interfaceName}
                                onMouseEnter={() => handleRowHover(rowIndex)}
                                onMouseLeave={() => handleRowHover(null)}
                            >
                                <td style={{ position: 'sticky', left: 0, zIndex: 1, backgroundColor: 'white' }}>{interfaceName}</td>
                                {columns.map(column => (
                                    <td key={column}>{renderEditableCell(interfaceName, column, data.Id[interfaceName][column], rowIndex)}</td>
                                ))}
                                <td style={{ position: 'sticky', right: 0, zIndex: 1, backgroundColor: 'white' }}>
                                    {editingId === interfaceName ? (
                                        <>
                                            <Button color="primary" size="sm" onClick={() => handleSave(interfaceName)} className="me-2">
                                                <i className="ri-save-line"></i>
                                            </Button>
                                            <Button color="secondary" size="sm" onClick={handleCancel}>
                                                <i className="ri-close-line"></i>
                                            </Button>
                                        </>
                                    ) : (
                                        <button color="primary" size="sm" onClick={() => handleEdit(interfaceName)} style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>
                                            <i className="ri-edit-line"></i>
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        );
    };

    return (
        <div style={{ overflowX: 'auto' }}>
            {renderTable(serviceData)}
        </div>
    )
}

export default TCPIP_Config
