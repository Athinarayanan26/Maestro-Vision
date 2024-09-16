import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_GLOBAL_CONFIG, UPDATE_TCPIP_STACK_GLOBAL_CONFIG } from '../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input } from 'reactstrap';

const TCPIP_Global = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editedValue, setEditedValue] = useState(null);
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCPIP_STACK_GLOBAL_CONFIG, {
                    deviceId: deviceId
                })
                setServiceData(response)
                console.log('response', response);
                setEditedValue(response["Tcp Default Mss"])
                console.log('editedValue', editedValue);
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
        </div>
    );
    if (!serviceData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    const handleInputChange = (value) => {
        setEditedValue(value);
    };

    const handleSave = async () => {
        try {
            await axios.post(UPDATE_TCPIP_STACK_GLOBAL_CONFIG, {
                deviceId: deviceId,
                Tcp_Default_Mss: editedValue
            });
            setServiceData(prev => ({...prev, Tcp_Default_Mss: editedValue}));
        } catch (error) {
            console.error('Error updating data:', error);
        }
    };

    return (
        <div>
            <Table bordered>
                <thead>
                    <tr>
                        <th> Global Setting</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Tcp Default Mss</td>
                        <td>
                            <Input
                                type="number"
                                value={editedValue}
                                onChange={(e) => handleInputChange(e.target.value)}
                            />
                        </td>
                        <td>
                            <Button color="primary" onClick={handleSave}>
                                <i className="ri-save-line"></i>
                            </Button>                          
                        </td>
                    </tr>
                </tbody>
            </Table>
        </div>
    )
}

export default TCPIP_Global
