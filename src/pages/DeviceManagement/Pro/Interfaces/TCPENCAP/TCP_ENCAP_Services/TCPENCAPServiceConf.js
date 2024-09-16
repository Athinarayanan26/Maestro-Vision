import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_SERVICE_CONFIG, UPDATE_TCP_ENCAP_SERVICE_CONFIG, DELETE_TCP_ENCAP_SERVICE_CONFIG } from '../../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input } from 'reactstrap';

const TCP_ENCAP_ServiceConf = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editedValues, setEditedValues] = useState({});
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCP_ENCAP_SERVICE_CONFIG, {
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
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
        </div>
    );
    if (!serviceData) return (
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

    const renderCell = (value) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }
        return <span>{highlightText(value.toString())}</span>;
    };

    const handleEdit = (id) => {
        setEditingId(id);
        setEditedValues(serviceData.data[id]);
    };

    const handleInputChange = (key, value) => {
        setEditedValues(prev => ({...prev, [key]: value}));
    };

    const renderEditableCell = (id, key, value) => {
        if (editingId === id) {
            return (
                <Input
                    value={editedValues[key] || ''}
                    onChange={(e) => handleInputChange(key, e.target.value)}
                />
            );
        }
        return renderCell(value);
    };

    const renderTable = (data) => {
        if (!data || typeof data !== 'object' || !data.data || typeof data.data !== 'object') return null;

        const keys = Object.keys(data.data);
        if (keys.length === 0) return null;

        const filteredKeys = keys.filter(key => 
            key.toLowerCase().includes(searchTerm.toLowerCase()) ||
            Object.values(data.data[key]).some(value => 
                value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
            )
        );

        return (
            <Table bordered>
                <thead>
                    <tr>
                        <th>Key</th>
                        {Object.keys(data.data[keys[0]]).map(subKey => (
                            <th key={subKey}>{subKey}</th>
                        ))}
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredKeys.map(key => (
                        <tr key={key}>
                            <td>{key}</td>
                            {Object.entries(data.data[key]).map(([subKey, value], index) => (
                                <td key={index}>{renderEditableCell(key, subKey, value)}</td>
                            ))}
                            <td>
                                <Button color="primary" onClick={() => handleEdit(key)}>
                                    {editingId === key ? 'Save' : 'Edit'}
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        );
    };

    return (
        <div>
            {renderTable(serviceData)}
        </div>
    )
}

export default TCP_ENCAP_ServiceConf
