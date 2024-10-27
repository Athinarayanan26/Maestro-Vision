import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_CONFIG, UPDATE_TCPIP_STACK_CONFIG } from '../../../../../helpers/url_helper';
import { Table, Button, Input, Spinner } from 'reactstrap';
import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import { toast, ToastContainer } from 'react-toastify';

const TCPIP_Config = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editingIds, setEditingIds] = useState([]); // Changed to array for multiple selection
    const [editedValues, setEditedValues] = useState({});
    const [saveLoading, setSaveLoading] = useState({});
    const deviceId = useParams().id;
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCPIP_STACK_CONFIG, {
                    deviceId: deviceId
                })
                setServiceData(response?.tcpip)
                setLoading(false)
            } catch (error) {
                setLoading(false)
            }
        }

        fetchData()
    }, [deviceId])

    if (loading) return (
        <div className='d-flex justify-content-center align-items-center' style={{ height: '100vh' }}>
            <Spinner color="primary" />
        </div>
    );

    if (!serviceData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    const renderCell = (value) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }
        if (Array.isArray(value)) {
            return (
                <ul>
                    {value.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            );
        }
        return <span>{value.toString()}</span>;
    };

    const handleEdit = (id) => {
        if (editingIds.includes(id)) {
            setEditingIds(editingIds.filter(editId => editId !== id));
            const newEditedValues = { ...editedValues };
            delete newEditedValues[id];
            setEditedValues(newEditedValues);
        } else {
            setEditingIds([...editingIds, id]);
            setEditedValues(prev => ({ ...prev, [id]: serviceData[id] }));
        }
    };

    const handleInputChange = (id, key, value) => {
        setEditedValues(prev => ({
            ...prev,
            [id]: { ...(prev[id] || {}), [key]: value }
        }));
    };

    const handleSaveAll = async () => {
        setSaveLoading(prev => ({ ...prev, all: true }));
        try {
            const updatePromises = editingIds.map(async (id) => {
                const updateData = {
                    "isUpdate": true,
                    "deviceId": deviceId,
                    "interfaceId": id,
                    "Mac Address": editedValues[id]?.["Mac Addr"] || serviceData[id]["Mac Addr"],
                    "Promiscuous": editedValues[id]?.["Promiscuous"] || serviceData[id]["Promiscuous"],
                    "Server Ip List": Array.isArray(editedValues[id]?.["Server Ip List"]) ? editedValues[id]["Server Ip List"] :
                        (editedValues[id]?.["Server Ip List"] ? JSON.parse(editedValues[id]["Server Ip List"]) : []) ||
                        (Array.isArray(serviceData[id]["Server Ip List"]) ? serviceData[id]["Server Ip List"] :
                            (serviceData[id]["Server Ip List"] ? JSON.parse(serviceData[id]["Server Ip List"]) : [])),
                    "Tcp Ulp Listen Port": editedValues[id]?.["Tcp Ulp Listen Port"] || serviceData[id]["Tcp Ulp Listen Port"],
                    "Tcp Ulp Name": editedValues[id]?.["Tcp Ulp Name"] || serviceData[id]["Tcp Ulp Name"],
                    "Tcpip Stack On": editedValues[id]?.["Tcpip Stack On"] || serviceData[id]["Tcpip Stack On"]
                };
                return axios.post(UPDATE_TCPIP_STACK_CONFIG, updateData);
            });

            const responses = await Promise.all(updatePromises);
            const allSuccessful = responses.every(response => response?.statusCode === 200);

            if (allSuccessful) {
                setServiceData(prevData => {
                    const newData = { ...prevData };
                    editingIds.forEach(id => {
                        newData[id] = { ...newData[id], ...editedValues[id] };
                    });
                    return newData;
                });
                toast.success('All changes saved successfully!', { toastId: 'save-all-success' });
                setEditingIds([]);
                setEditedValues({});
            } else {
                const errorMessages = responses
                    .filter(response => response?.statusCode !== 200)
                    .map(response => JSON.parse(response?.message)?.errval)
                    .join(', ');
                toast.error(errorMessages || "Failed to save some changes", { toastId: 'save-error' });
            }
        } catch (error) {
            console.error('Error saving changes:', error);
            toast.error('Error saving changes. Please try again.', { toastId: 'save-error' });
        } finally {
            setSaveLoading(prev => ({ ...prev, all: false }));
        }
    };

    const handleSaveRow = async (id) => {
        setSaveLoading(prev => ({ ...prev, [id]: true }));
        try {
            const updateData = {
                "isUpdate": true,
                "deviceId": deviceId,
                "interfaceId": id,
                "Mac Address": editedValues[id]?.["Mac Addr"] || serviceData[id]["Mac Addr"],
                "Promiscuous": editedValues[id]?.["Promiscuous"] || serviceData[id]["Promiscuous"],
                "Server Ip List": Array.isArray(editedValues[id]?.["Server Ip List"]) ? editedValues[id]["Server Ip List"] :
                    (editedValues[id]?.["Server Ip List"] ? JSON.parse(editedValues[id]["Server Ip List"]) : []) ||
                    (Array.isArray(serviceData[id]["Server Ip List"]) ? serviceData[id]["Server Ip List"] :
                        (serviceData[id]["Server Ip List"] ? JSON.parse(serviceData[id]["Server Ip List"]) : [])),
                "Tcp Ulp Listen Port": editedValues[id]?.["Tcp Ulp Listen Port"] || serviceData[id]["Tcp Ulp Listen Port"],
                "Tcp Ulp Name": editedValues[id]?.["Tcp Ulp Name"] || serviceData[id]["Tcp Ulp Name"],
                "Tcpip Stack On": editedValues[id]?.["Tcpip Stack On"] || serviceData[id]["Tcpip Stack On"]
            };

            const response = await axios.post(UPDATE_TCPIP_STACK_CONFIG, updateData);

            if (response?.statusCode === 200) {
                setServiceData(prevData => ({
                    ...prevData,
                    [id]: { ...prevData[id], ...editedValues[id] }
                }));
                toast.success('Changes saved successfully!', { toastId: `save-success-${id}` });
                setEditingIds(prev => prev.filter(editId => editId !== id));
                setEditedValues(prev => {
                    const newValues = { ...prev };
                    delete newValues[id];
                    return newValues;
                });
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || "Failed to save changes";
                toast.error(errorMessage, { toastId: `save-error-${id}` });
            }
        } catch (error) {
            console.error('Error saving changes:', error);
            toast.error('Error saving changes. Please try again.', { toastId: `save-error-${id}` });
        } finally {
            setSaveLoading(prev => ({ ...prev, [id]: false }));
        }
    };

    const handleCancel = (id = null) => {
        if (id) {
            setEditingIds(prev => prev.filter(editId => editId !== id));
            setEditedValues(prev => {
                const newValues = { ...prev };
                delete newValues[id];
                return newValues;
            });
        } else {
            setEditingIds([]);
            setEditedValues({});
        }
    };

    const renderEditableCell = (id, key, value) => {
        if (editingIds.includes(id)) {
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
                        value={editedValues[id]?.[key] ? editedValues[id][key].map(ip => ({ value: ip, label: ip })) : options}
                        onChange={(selectedOptions) => {
                            const newIpList = selectedOptions ? selectedOptions.map(option => option.value) : [];
                            handleInputChange(id, key, newIpList);
                        }}
                        placeholder="Enter IP addresses..."
                        isClearable
                    />
                );
            } else if (key === 'Promiscuous' || key === 'Tcpip Stack On') {
                const options = [
                    { value: true, label: 'True' },
                    { value: false, label: 'False' }
                ];
                return (
                    <div style={{ width: '120px' }}>
                        <Select
                            options={options}
                            value={options.find(option => option.value === editedValues[id]?.[key])}
                            onChange={(selectedOption) => handleInputChange(id, key, selectedOption.value)}
                        />
                    </div>
                );
            } else if (key === 'Mac Addr') {
                return (
                    <Input
                        type="text"
                        value={editedValues[id]?.[key] || ''}
                        onChange={(e) => handleInputChange(id, key, e.target.value)}
                    />
                );
            } else if (key === 'Tcp Ulp Listen Port') {
                return (
                    <div style={{ width: '120px' }}>
                        <Input
                            type="number"
                            value={editedValues[id]?.[key] !== undefined ? editedValues[id][key] : ''}
                            onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            onChange={(e) => handleInputChange(id, key, e.target.value !== '' ? parseInt(e.target.value) : '')}
                            min="0"
                            max="65535"
                        />
                    </div>
                );
            } else {
                return (
                    <Input
                        type="text"
                        value={editedValues[id]?.[key] || ''}
                        onChange={(e) => handleInputChange(id, key, e.target.value)}
                    />
                );
            }
        }
        if (key === 'Server Ip List') {
            if (!value || value === '[]' || value === '' || value === '""') {
                return <span>N/A</span>;
            }
            try {
                const ipList = Array.isArray(value) ? value : JSON.parse(value.replace(/'/g, '"'));
                if (Array.isArray(ipList) && ipList.length > 0) {
                    return (
                        <ul className="list-unstyled mb-0">
                            {ipList.map((ip, index) => (
                                <li key={index}>{ip}</li>
                            ))}
                        </ul>
                    );
                }
                return <span>N/A</span>;
            } catch (error) {
                const ipArray = value.replace(/^\[|\]$/g, '').split(',').map(ip => ip.trim()).filter(ip => ip);
                if (ipArray.length > 0) {
                    return (
                        <ul className="list-unstyled mb-0">
                            {ipArray.map((ip, index) => (
                                <li key={index}>{ip}</li>
                            ))}
                        </ul>
                    );
                }
                return <span>N/A</span>;
            }
        }
        return renderCell(value);
    };

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const renderTable = (data) => {
        if (!data || typeof data !== 'object') return null;

        const interfaces = Object.keys(data);
        if (interfaces.length === 0) return null;

        const columns = Object.keys(data[interfaces[0]]);

        let filteredInterfaces = interfaces.filter(interfaceName =>
            interfaceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            Object.values(data[interfaceName]).some(value =>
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
                    const aValue = data[a][sortConfig.key];
                    const bValue = data[b][sortConfig.key];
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
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    <Table bordered hover responsive>
                        <thead>
                            <tr>
                                <th
                                    onClick={() => requestSort('Interface')}
                                    style={{ position: 'sticky', top: 0, left: 0, zIndex: 3, backgroundColor: 'white', cursor: 'pointer' }}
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
                                        style={{ position: 'sticky', top: 0, zIndex: 2, backgroundColor: 'white', cursor: 'pointer' }}
                                    >
                                        {column}
                                        {sortConfig.key === column && (
                                            <span>{sortConfig.direction === 'ascending' ? ' ▲' : ' ▼'}</span>
                                        )}
                                    </th>
                                ))}
                                <th style={{ position: 'sticky', top: 0, right: 0, zIndex: 3, backgroundColor: 'white' }}>
                                    {editingIds.length >= 2 && (
                                        <div className="mb-3 d-flex justify-content-end">
                                            <Button color="primary" onClick={handleSaveAll} className="me-2" disabled={saveLoading.all}>
                                                {saveLoading.all ? <Spinner size="sm" /> : <i className="ri-save-line"></i>}
                                            </Button>
                                            <Button color="secondary" onClick={() => handleCancel()} disabled={saveLoading.all}>
                                                <i className="ri-close-line"></i>
                                            </Button>
                                        </div>
                                    )}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInterfaces.map((interfaceName) => (
                                <tr key={interfaceName}>
                                    <td style={{ position: 'sticky', left: 0, zIndex: 1, backgroundColor: 'white' }}>{interfaceName}</td>
                                    {columns.map(column => (
                                        <td key={column}>{renderEditableCell(interfaceName, column, data[interfaceName][column])}</td>
                                    ))}
                                    <td style={{ position: 'sticky', right: 0, zIndex: 1, backgroundColor: 'white' }}>
                                        {editingIds.includes(interfaceName) ? (
                                            <div className="d-flex">
                                                <Button color="primary" size="sm" onClick={() => handleSaveRow(interfaceName)} className="me-2" disabled={saveLoading[interfaceName]}>
                                                    {saveLoading[interfaceName] ? <Spinner size="sm" /> : <i className="ri-save-line"></i>}
                                                </Button>
                                                <Button color="secondary" size="sm" onClick={() => handleCancel(interfaceName)} disabled={saveLoading[interfaceName]}>
                                                    <i className="ri-close-line"></i>
                                                </Button>
                                            </div>
                                        ) : (
                                            <Button
                                                color="primary"
                                                size="sm"
                                                onClick={() => handleEdit(interfaceName)}
                                            >
                                                <i className="ri-edit-line" style={{ color: '#fff' }}></i>
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </div>
        );
    };

    return (
        <div>
            {renderTable(serviceData)}
        </div>
    )
}

export default TCPIP_Config