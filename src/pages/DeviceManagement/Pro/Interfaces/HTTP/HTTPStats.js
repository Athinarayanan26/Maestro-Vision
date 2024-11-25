import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Table, Form } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Loader from '../../../../../Components/Common/Loader';
import { GET_HTTP_STATS_DATA, CLEAR_HTTP_STATS, UPDATE_HTTP_STATS } from '../../../../../helpers/url_helper';
import { UncontrolledTooltip } from 'reactstrap';
import { toast } from 'react-toastify';

function HTTPStats({ isActive }, ref) {
    const deviceId = useParams().id;
    const [httpStats, setHttpStats] = useState({
        "Delete Timer Group": 0,
        "No Buffer Count": 0,
        "Request Count": 0,
        "Session Delete": 0,
        "Session Sumbit": 0,
        "Submit Timer Group": 0,
        "Submit Timer Group Fail": 0,
        "Response Count": 0
    });
    const [isLoading, setIsLoading] = useState(true);
    const [selectedFields, setSelectedFields] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const [isClearingStats, setIsClearingStats] = useState(false);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [isHeaderHovered, setIsHeaderHovered] = useState(false);


    useEffect(() => {
        fetchHttpStats(true);
    }, []);

    useEffect(() => {
        let interval;
        if (isActive) {
            interval = setInterval(() => {
                fetchHttpStats(false);
            }, 10000);
        }
        return () => {
            if (interval) {
                clearInterval(interval);
            }
        };
    }, [isActive]);

    const fetchHttpStats = async (showLoader = false) => {
        if (showLoader) setIsLoading(true);
        try {
            const response = await axios.post(GET_HTTP_STATS_DATA, {
                deviceId: deviceId
            });
            
            const updatedStats = {
                "Delete Timer Group": response?.["Delete Timer Group"] || 0,
                "No Buffer Count": response?.["No Buffer Count"] || 0,
                "Request Count": response?.["Request Count"] || 0,
                "Session Delete": response?.["Session Delete"] || 0,
                "Session Sumbit": response?.["Session Sumbit"] || 0,
                "Submit Timer Group": response?.["Submit Timer Group"] || 0,
                "Submit Timer Group Fail": response?.["Submit Timer Group Fail"] || 0,
                "Response Count": response?.["Response Count"] || 0
            };
            setHttpStats(updatedStats);
        } catch (error) {
            console.error('Error fetching HTTP stats:', error);
            setHttpStats({
                "Delete Timer Group": 0,
                "No Buffer Count": 0,
                "Request Count": 0,
                "Session Delete": 0,
                "Session Sumbit": 0,
                "Submit Timer Group": 0,
                "Submit Timer Group Fail": 0,
                "Response Count": 0
            });
        }
        if (showLoader) setIsLoading(false);
    };

    const clearSelectedStats = async () => {
        if (selectedFields.length === 0) return;

        setIsClearingStats(true);
        try {
            const payload = {
                deviceId: deviceId,
                isUpdate: true,
                ...selectedFields.reduce((acc, field) => {
                    acc[field] = 0;
                    return acc;
                }, {})
            };

            if (selectAll) {
                const response = await axios.post(CLEAR_HTTP_STATS, payload);
                if (response?.statusCode === 200) {
                    toast.success("Successfully cleared all stats", {
                        toastId: "clear-all-success",
                        pauseOnFocusLoss: false
                    });
                    await fetchHttpStats();
                    setSelectedFields([]);
                    setSelectAll(false);
                } else {
                    toast.error(response?.message || "Failed to clear stats", {
                        toastId: "clear-all-error",
                        pauseOnFocusLoss: false
                    });
                }
            } else {
                const response = await axios.post(UPDATE_HTTP_STATS, payload);
                if (response?.statusCode === 200) {
                    toast.success("Successfully cleared selected stats", {
                        toastId: "clear-selected-success",
                        pauseOnFocusLoss: false
                    });
                    await fetchHttpStats();
                    setSelectedFields([]);
                } else {
                    toast.error(response?.message || "Failed to clear selected stats", {
                        toastId: "clear-selected-error",
                        pauseOnFocusLoss: false
                    });
                }
            }
        } catch (error) {
            console.error('Error clearing HTTP stats:', error);
            toast.error("Error clearing stats", {
                toastId: "clear-error",
                pauseOnFocusLoss: false
            });
        }
        setIsClearingStats(false);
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

    useImperativeHandle(ref, () => ({
        fetchHttpStats,
        handleClearSelection: () => {
            setSelectedFields([]);
            setSelectAll(false);
        },
        clearSelectedStats
    }));

    return (
        <>
            <Table bordered striped hover>
                <thead>
                <tr onMouseEnter={() => setIsHeaderHovered(true)}
                    onMouseLeave={() => setIsHeaderHovered(false)}>
                    <th className="text-center" style={{width:'100px'}}>
                        {(isHeaderHovered || selectedFields.length > 0) && (
                            <Form.Check
                                type="checkbox"
                                checked={selectAll}
                                onChange={handleSelectAll}
                            />
                        )}
                    </th>
                        <th className="align-middle text-center">Field</th>
                        <th className="align-middle text-center">Value</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(httpStats).map(([key, value], index) => (
                        <tr key={index}
                        onMouseEnter={() => setHoveredRow(key)}
                        onMouseLeave={() => setHoveredRow(null)}>
                        <td className="align-middle text-center" style={{width:'100px'}}>
                            {(hoveredRow === key || selectedFields.length > 0) && (
                                <Form.Check
                                    type="checkbox"
                                    checked={selectedFields.includes(key)}
                                    onChange={() => handleFieldSelect(key)}
                                />
                            )}
                        </td>
                        <td className="align-middle" style={{ paddingLeft: '15px' }}>{key}</td>
                        <td className="align-middle text-center">{isLoading ? <Loader /> : value}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </>
    );
}

export default forwardRef(HTTPStats);
