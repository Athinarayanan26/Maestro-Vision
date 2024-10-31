import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_STATS_DATA } from '../../../../../helpers/url_helper';
import { UncontrolledTooltip } from 'reactstrap';

const HTTPStats = () => {
    const deviceId = useParams().id;
    const [httpStats, setHttpStats] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [selectedFields, setSelectedFields] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    useEffect(() => {
        fetchHttpStats(true);
        const interval = setInterval(() => {
            fetchHttpStats(false);
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchHttpStats = async (showLoader = false) => {
        if (showLoader) setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_STATS_DATA, {
                deviceId: deviceId
            });
            setHttpStats(response);
        } catch (error) {
            console.error('Error fetching HTTP stats:', error);
        }
        if (showLoader) setIsLoading(false);
    };

    const handleSelectAll = (e) => {
        setSelectAll(e.target.checked);
        if (e.target.checked) {
            setSelectedFields(Object.keys(httpStats).sort());
        } else {
            setSelectedFields([]);
        }
    };

    const handleFieldSelect = (field) => {
        if (selectedFields.includes(field)) {
            setSelectedFields(selectedFields.filter(f => f !== field));
            setSelectAll(false);
        } else {
            setSelectedFields([...selectedFields, field]);
            if (selectedFields.length + 1 === Object.keys(httpStats).length) {
                setSelectAll(true);
            }
        }
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div>
            <div className="d-flex justify-content-end mb-3">
                <Button 
                    variant="primary" 
                    onClick={() => fetchHttpStats(true)}
                    id="refreshBtn"
                    className="me-2"
                >
                    <i className="ri-refresh-line" />
                </Button>
                <UncontrolledTooltip target="refreshBtn">
                    Refresh Stats
                </UncontrolledTooltip>
            </div>

            <Table bordered hover>
                <thead>
                    <tr>
                        <th>
                            <Form.Check
                                type="checkbox"
                                checked={selectAll}
                                onChange={handleSelectAll}
                            />
                        </th>
                        <th>Field</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(httpStats).sort().map(([key, value], index) => (
                        <tr key={index}>
                            <td>
                                <Form.Check
                                    type="checkbox"
                                    checked={selectedFields.includes(key)}
                                    onChange={() => handleFieldSelect(key)}
                                />
                            </td>
                            <td>{key}</td>
                            <td>{value}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default HTTPStats;
