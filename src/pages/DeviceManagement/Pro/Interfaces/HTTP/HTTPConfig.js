import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button } from 'react-bootstrap';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_CONFIG_DATA } from '../../../../../helpers/url_helper';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const HTTPConfig = () => {
    const deviceId = useParams().id;
    const [httpConfig, setHttpConfig] = useState({
        "Decode Http2 Enable": 0,
        "Decode Http Enable": 1,
        "Http Body Slice Bytes": 10240
    });
    const [isLoading, setIsLoading] = useState(true);
    const [modifiedFields, setModifiedFields] = useState({});

    useEffect(() => {
        fetchHttpConfig();
    }, []);

    const fetchHttpConfig = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_CONFIG_DATA, {
                deviceId: deviceId
            });
            setHttpConfig(response);
            setModifiedFields({});
        } catch (error) {
            console.error('Error fetching HTTP config:', error);
            toast.error("Error fetching HTTP config", {
                toastId: "fetch-error",
                pauseOnFocusLoss: false
            });
        }
        setIsLoading(false);
    };

    const handleInputChange = (key, value) => {
        setHttpConfig(prevConfig => ({
            ...prevConfig,
            [key]: value
        }));
        setModifiedFields(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleSave = async () => {
        if (Object.keys(modifiedFields).length === 0) return;

        try {
            const response = await axios.post(GET_HTTP_CONFIG_DATA, {
                deviceId: deviceId,
                isUpdate: true,
                ...modifiedFields
            });

            if (response?.statusCode === 200) {
                toast.success("HTTP configuration updated successfully", {
                    toastId: "update-success",
                    pauseOnFocusLoss: false
                });
                await fetchHttpConfig();
            } else {
                toast.error(response?.message || "Update failed", {
                    toastId: "update-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error saving HTTP config:', error);
            toast.error("Error saving HTTP config", {
                toastId: "save-error",
                pauseOnFocusLoss: false
            });
        }
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div>
            <div className="text-end mb-3">
                <Button 
                    color="primary"
                    onClick={handleSave}
                    id="saveBtn"
                    disabled={Object.keys(modifiedFields).length === 0}
                >
                    <i className="ri-save-line" />
                </Button>
            </div>

            <Table bordered hover>
                <tbody>
                    {Object.entries(httpConfig).sort().map(([key, value]) => (
                        <tr key={key}>
                            <td>{key}</td>
                            <td>
                                <Form.Control
                                    type="number"
                                    value={value}
                                    onChange={(e) => handleInputChange(key, parseInt(e.target.value))}
                                    min={0}
                                    onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default HTTPConfig;
