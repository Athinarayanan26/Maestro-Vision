import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Spinner , UncontrolledTooltip } from 'reactstrap';
import { Form } from 'react-bootstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import NoDataFound from "../NoData";

const SystemMode = () => {
    const [modeData, setModeData] = useState(null);
    const [selectedMode, setSelectedMode] = useState('');
    const [currentMode, setCurrentMode] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const deviceIpAddress = useParams().id;

    const systemModeOptions = ['license', 'single', 'cluster'];

    useEffect(() => {
        fetchModeData();
    }, [deviceIpAddress]);

    const fetchModeData = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/mode`, {
                deviceId: deviceIpAddress
            });
            setModeData(response);
            setSelectedMode(response["System Mode"]);
            setCurrentMode(response["System Mode"]);
        } catch (error) {
            console.error("Error fetching mode data:", error);
        }
        setLoading(false);
    };

    const handleSave = async () => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/setsysmode`, {
                deviceId: deviceIpAddress,
                isUpdate: false,
                "System Mode": selectedMode
            });
            
            if (response?.statusCode === 200) {
                toast.success("System mode updated successfully", { 
                    toastId: "update-mode-success",
                    pauseOnFocusLoss: false 
                });
                fetchModeData();
            } else {
                toast.error(response?.message || "Failed to update system mode", { 
                    toastId: "update-mode-error",
                    pauseOnFocusLoss: false 
                });
            }
        } catch (error) {
            console.error("Error updating system mode:", error);
            toast.error("Failed to update system mode", { 
                toastId: "update-mode-error",
                pauseOnFocusLoss: false 
            });
        }
        setIsLoading(false);
    };

    if (loading) {
        return (
            <div className="text-center">
                <Spinner color="primary" />
            </div>
        );
    }

    if (!modeData) {
        return <NoDataFound />;
    }

    return (
        <div className="card p-2">        
            <div className="d-flex justify-content-between align-items-center">
                <span>System Mode: <span className="fw-bold">({currentMode})</span></span>
                <div className="d-flex align-items-center">
                    <Form.Select 
                        value={selectedMode}
                        onChange={(e) => setSelectedMode(e.target.value)}
                        className="me-2"
                    >
                        {systemModeOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </Form.Select>
                    <Button 
                        color="primary"
                        onClick={handleSave}
                        disabled={isLoading || selectedMode === currentMode}
                        id="saveBtn"
                    >
                        {isLoading ? (
                            <Spinner size="sm" />
                        ) : (
                            <i className="ri-save-line" />
                        )}
                    </Button>
                    <UncontrolledTooltip placement="top" target="saveBtn">
                        Save System Mode
                    </UncontrolledTooltip>
                </div>
            </div>         
        </div>
    );
};

export default SystemMode;
