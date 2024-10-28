import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCPIP_STACK_GLOBAL_CONFIG, UPDATE_TCPIP_STACK_GLOBAL_CONFIG } from '../../../../../helpers/url_helper';
import { Placeholder, Table, Button, Input, Spinner } from 'reactstrap';
import { toast } from 'react-toastify';

const TCPIP_Global = ({ searchTerm }) => {
    const [serviceData, setServiceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editedValue, setEditedValue] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const deviceId = useParams().id;

    const fetchData = async () => {
        try {
            const response = await axios.post(GET_TCPIP_STACK_GLOBAL_CONFIG, {
                deviceId: deviceId
            })
            setServiceData(response)
            setEditedValue(response["Tcp Default Mss"])
            setLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error)
            setError(error)
            setLoading(false)
        }
    }

    useEffect(() => {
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

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditedValue(serviceData["Tcp Default Mss"]);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const response = await axios.post(UPDATE_TCPIP_STACK_GLOBAL_CONFIG, {
                isUpdate: true,
                deviceId: deviceId,
                "Tcp Default Mss": parseInt(editedValue)
            });
            
            if (response?.statusCode === 200) {
                toast.success('TCP Default MSS updated successfully', {
                    toastId: 'update-tcpip-global-success',
                    pauseOnFocusLoss: false
                });
                await fetchData();
                setIsEditing(false);
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Error saving changes. Please try again.';
                toast.error(errorMessage, {
                    toastId: 'update-tcpip-global-error',
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error updating data:', error);
            toast.error('Error saving changes. Please try again.', {
                toastId: 'update-tcpip-global-error',
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div>
            <Table bordered>
                <thead>
                    <tr>
                        <th colSpan={3}>Global Setting</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Tcp Default Mss</td>
                        <td>
                            {isEditing ? (
                                <Input
                                    type="number"
                                    value={editedValue}
                                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                    onChange={(e) => handleInputChange(e.target.value)}
                                    disabled={isSaving}
                                />
                            ) : (
                                serviceData["Tcp Default Mss"]
                            )}
                        </td>
                        <td>
                            {isEditing ? (
                                <>
                                    <button color="primary" onClick={handleSave} className="me-2" style={{border: 'none'}} disabled={isSaving}>
                                        {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line"></i>}
                                    </button>
                                    <button color="secondary" onClick={handleCancel} style={{border: 'none'}} disabled={isSaving}>
                                        <i className="ri-close-line"></i>
                                    </button>
                                </>
                            ) : (
                                <button color="primary" onClick={handleEdit} style={{border: 'none'}}>
                                    <i className="ri-edit-line"></i>
                                </button>
                            )}
                        </td>
                    </tr>
                </tbody>
            </Table>
        </div>
    )
}

export default TCPIP_Global
