import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Row, Col, Placeholder } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GET_GTPV2_CONFIG_DATA, UPDATE_GTPV2_CONFIG_DATA, GET_GTPV2_STATS_DATA, CLEAR_GTPV2_STATS } from '../../../../../helpers/url_helper';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const GTPV2Combined = () => {
    const deviceId = useParams().id;
    const [gtpv2Config, setGtpv2Config] = useState({});
    const [gtpv2Stats, setGtpv2Stats] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [selectedStats, setSelectedStats] = useState({});
    const [selectAll, setSelectAll] = useState(false);

    useEffect(() => {
        fetchGtpv2Config();
        fetchGtpv2Stats();

        // Set up interval for fetching stats every 10 seconds
        const interval = setInterval(fetchGtpv2Stats, 10000);

        return () => clearInterval(interval);
    }, []);

    const fetchGtpv2Config = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_GTPV2_CONFIG_DATA, { deviceId });
            setGtpv2Config(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching GTPV2 config:', error);
            setIsLoading(false);
        }
    };

    const fetchGtpv2Stats = async () => {
        try {
            const response = await axios.post(GET_GTPV2_STATS_DATA, { deviceId });
            setGtpv2Stats(response);
        } catch (error) {
            console.error('Error fetching GTPV2 stats:', error);
            setGtpv2Stats({});
        }
    };

    const handleInputChange = (value) => {
        setGtpv2Config(prevConfig => ({
            ...prevConfig,
            "GTPV2 Enable": value
        }));
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            setIsSaving(true);
            const value = gtpv2Config["GTPV2 Enable"] || 0;
            const response = await axios.post(UPDATE_GTPV2_CONFIG_DATA, {
                deviceId,
                "isUpdate" : true,
                "GTPV2 Enable": value
            });

            if (response?.statusCode === 200) {
                if (gtpv2Config["GTPV2 Enable"] === undefined || gtpv2Config["GTPV2 Enable"] === '') {
                    toast.success(`GTPV2 Enable updated with default value: 0`, {
                        toastId: 'update-success',
                        pauseOnFocusLoss: false
                    });
                } else {
                    toast.success('Update successful', {
                        toastId: 'update-success',
                        pauseOnFocusLoss: false
                    });
                }
                setIsEditing(false);
                await fetchGtpv2Config();
            } else {
                const errorMessage = JSON.parse(response?.message)?.errval || 'Failed to update configuration';
                toast.error(errorMessage, {
                    toastId: 'update-error',
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error saving GTPV2 config:', error);
            toast.error('Failed to update configuration', {
                toastId: 'update-error',
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleClearStats = async () => {
        try {
            setIsClearing(true);
            const statsToClear = Object.keys(selectedStats).filter(key => selectedStats[key]);
            const payload = {
                deviceId,
                "isUpdate" : true,
                ...statsToClear.reduce((acc, stat) => ({...acc, [stat]: 0}), {})
            };
            
            const response = await axios.post(CLEAR_GTPV2_STATS, payload);

            if (response?.statusCode === 200) {
                const selectedFieldNames = Object.keys(selectedStats).filter(key => selectedStats[key]);
                const successMessage = selectAll ? 
                    'All stats cleared successfully' : 
                    `Stats cleared for: ${selectedFieldNames.join(', ')}`;
                    
                toast.success(successMessage, {
                    toastId: 'clear-success',
                    pauseOnFocusLoss: false
                });
                await fetchGtpv2Stats();
                setSelectedStats({});
                setSelectAll(false);
            } else {
                toast.error('Failed to clear stats', {
                    toastId: 'clear-error',
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            console.error('Error clearing GTPV2 stats:', error);
            toast.error('Failed to clear stats', {
                toastId: 'clear-error',
                pauseOnFocusLoss: false
            });
        } finally {
            setIsClearing(false);
        }
    };

    const handleSelectStat = (statName) => {
        setSelectedStats(prev => ({
            ...prev,
            [statName]: !prev[statName]
        }));
    };

    const handleSelectAll = () => {
        const newSelectAll = !selectAll;
        setSelectAll(newSelectAll);
        const newSelectedStats = {};
        Object.keys(gtpv2Stats).forEach(key => {
            newSelectedStats[key] = newSelectAll;
        });
        setSelectedStats(newSelectedStats);
    };

    const hasSelectedStats = Object.values(selectedStats).some(value => value);

    const sortedStats = Object.entries(gtpv2Stats).sort((a, b) => a[0].localeCompare(b[0]));

    if (isLoading) {
        return (
            <div className='d-flex flex-column'>
                <Placeholder animation="glow">
                    <Placeholder style={{ width: '100%' }} />
                </Placeholder>
            </div>
        );
    }

    return (
        <React.Fragment>
            <Row className="mb-3">
                <Col xs={12} md={2}>
                    <Button 
                        onClick={handleClearStats} 
                        disabled={!hasSelectedStats || isClearing || isLoading}
                    >
                        {isClearing ? 'Clearing...' : 'Clear Stats'}
                    </Button>
                </Col>
                
                <Col xs={12} md={2}>
                    <Button 
                        onClick={fetchGtpv2Stats}
                        disabled={isLoading}
                    >
                        Refresh
                    </Button>
                </Col>
                <Col xs={12} md={8}>
                    <Table bordered hover>
                        <tbody>
                            <tr>
                                <td>GTPV2 Enable (Range: 0-1)</td>
                                <td>
                                    {isEditing ? (
                                        <Form.Control
                                            type="number"
                                            value={gtpv2Config["GTPV2 Enable"]}
                                            onChange={(e) => handleInputChange(e.target.value)}
                                            min={0}
                                            max={1}
                                            placeholder="Default: 0"
                                            onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                            disabled={isLoading}
                                        />
                                    ) : (
                                        gtpv2Config["GTPV2 Enable"]
                                    )}
                                </td>
                                <td>
                                    {isEditing ? (
                                        <>
                                            <Button 
                                                onClick={handleSave} 
                                                disabled={isSaving || isLoading}
                                                variant="success"
                                                size="sm"
                                                className="me-2"
                                            >
                                                {isSaving ? 'Saving...' : 'Save'}
                                            </Button>
                                            <Button 
                                                onClick={handleCancel} 
                                                disabled={isSaving || isLoading}
                                                variant="secondary"
                                                size="sm"
                                            >
                                                Cancel
                                            </Button>
                                        </>
                                    ) : (
                                        <Button 
                                            onClick={handleEdit} 
                                            variant="primary" 
                                            size="sm"
                                            disabled={isLoading}
                                        >
                                            Edit
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        </tbody>
                    </Table>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        <Table bordered hover responsive>
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white' }}>
                                <tr>
                                    <th style={{width: '50px'}}>
                                        <Form.Check
                                            type="checkbox"
                                            checked={selectAll}
                                            onChange={handleSelectAll}
                                            disabled={isLoading}
                                        />
                                    </th>
                                    <th>Statistic Name</th>
                                    <th>Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedStats.map(([key, value], index) => (
                                    <tr key={index}>
                                        <td>
                                            <Form.Check
                                                type="checkbox"
                                                checked={selectedStats[key] || false}
                                                onChange={() => handleSelectStat(key)}
                                                disabled={isLoading}
                                            />
                                        </td>
                                        <td>{key}</td>
                                        <td>{value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                </Col>
            </Row>
        </React.Fragment>
    );
};

export default GTPV2Combined;