import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_PANEL_CONFIG } from '../../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input } from 'reactstrap';

const TCP_ENCAP_PanelConf = ({ searchTerm }) => {
    const [panelData, setPanelData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCP_ENCAP_PANEL_CONFIG, {
                    deviceId: deviceId
                })
                setPanelData(response)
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
    if (!panelData || !panelData.Id) return (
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

    const renderCell = (value, id, header) => {
        if (value === null || value === undefined) {
            return <span>N/A</span>;
        }
        if (editingId === id) {
            const type = typeof value;
            switch (type) {
                case 'number':
                    return <Input 
                        type="number"
                        value={value} 
                        onChange={(e) => handleEdit(id, header, parseFloat(e.target.value))}
                    />;
                case 'boolean':
                    return <Input 
                        type="checkbox"
                        checked={value}
                        onChange={(e) => handleEdit(id, header, e.target.checked)}
                    />;
                default:
                    return <Input 
                        type="text"
                        value={value.toString()} 
                        onChange={(e) => handleEdit(id, header, e.target.value)}
                    />;
            }
        }
        return <span>{highlightText(value.toString())}</span>;
    };

    const handleDelete = async (id) => {
        try {
            // Replace with your actual delete API endpoint
            await axios.delete(`/api/delete/${id}`);
            setPanelData(prevData => {
                const newData = {...prevData};
                delete newData.Id[id];
                return newData;
            });
        } catch (error) {
            console.error('Error deleting data:', error);
        }
    };

    const handleEdit = (id, header, value) => {
        setPanelData(prevData => ({
            ...prevData,
            Id: {
                ...prevData.Id,
                [id]: {
                    ...prevData.Id[id],
                    [header]: value
                }
            }
        }));
    };

    const renderTable = () => {
        const headers = Object.keys(panelData.Id.IG48);
        return (
            <Table bordered>
                <thead>
                    <tr>
                        <th>ID</th>
                        {headers.map(header => (
                            <th key={header}>{header}</th>
                        ))}
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(panelData.Id).map(([id, data]) => (
                        <tr key={id}>
                            <td>{renderCell(id)}</td>
                            {headers.map(header => (
                                <td key={header}>{renderCell(data[header], id, header)}</td>
                            ))}
                            <td>
                                {editingId === id ? (
                                    <Button color="success" onClick={() => setEditingId(null)}><i className="ri-save-line"></i></Button>
                                ) : (
                                    <Button color="primary" onClick={() => setEditingId(id)}><i className="ri-edit-line"></i></Button>
                                )}
                                <Button color="danger" onClick={() => handleDelete(id)}><i className="ri-delete-bin-line"></i></Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        );
    };

    return (
        <div>
            {renderTable()}
        </div>
    )
}

export default TCP_ENCAP_PanelConf
