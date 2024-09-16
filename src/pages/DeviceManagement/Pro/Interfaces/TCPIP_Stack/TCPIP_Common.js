import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_COMMON_CONFIG } from '../../../../../helpers/url_helper';
import { Placeholder, Table } from 'reactstrap';

const TCPIP_Common = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCPIP_STACK_COMMON_CONFIG, {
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
        if (Array.isArray(value)) {
            return <span>{highlightText(value.join(', '))}</span>;
        }
        return <span>{highlightText(value.toString())}</span>;
    };

    const renderEditableCell = (id, key, value) => {
        return renderCell(value);
    };

    const renderTable = (data) => {
        if (!data || typeof data !== 'object') return null;

        const keys = Object.keys(data);
        if (keys.length === 0) return null;

        const filteredKeys = keys.filter(key => 
            key.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (data[key] && data[key].toString().toLowerCase().includes(searchTerm.toLowerCase()))
        );

        return (
            <Table bordered>
                <thead>
                    <tr>
                        <th>Common Configuration</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {filteredKeys.map(key => (
                        <tr key={key}>
                            <td>{key}</td>
                            <td>{renderEditableCell(key, 'value', data[key])}</td>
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

export default TCPIP_Common
