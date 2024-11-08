import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { Table, Input, Button, Spinner, UncontrolledTooltip } from "reactstrap";
import { getFlowregexStatData } from "../../../../store/AdvancedPacketBroker/action";
import { CLEAR_FLOWREGEX_STATS, UPDATE_FLOWREGEX_STATS } from "../../../../helpers/url_helper";
import { toast } from "react-toastify";
import axios from "axios";

function Flowregexstats({ handleClearStats }) {
    document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | FLOWREGEX Statistics";

    const [selectedRows, setSelectedRows] = useState({});
    const [hoveredRow, setHoveredRow] = useState(null);
    const [isClearing, setIsClearing] = useState(false);
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    
    const flowregexstatdata = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getflowregexstat
    );

    const hasSelectedRows = Object.values(selectedRows).some(Boolean);

    useEffect(() => {
        dispatch(getFlowregexStatData(deviceIpAddress));
    }, [dispatch, deviceIpAddress]);

    const handleCheckboxChange = (id) => {
        setSelectedRows(prev => {
            const newSelection = {
                ...prev,
                [id]: !prev[id]
            };
            
            const selectedFields = {};
            Object.keys(newSelection).forEach(key => {
                if (newSelection[key]) {
                    selectedFields[key] = flowregexstatdata[key];
                }
            });

            return newSelection;
        });
    };

    const clearStats = async () => {
        setIsClearing(true);
        try {
            let payload;
            let url;
            const allFieldsSelected = Object.keys(flowregexstatdata || {}).length > 0 && 
                Object.keys(flowregexstatdata).every(key => selectedRows[key]);

            if (allFieldsSelected) {
                payload = { deviceId: deviceIpAddress };
                url = CLEAR_FLOWREGEX_STATS;
            } else {
                payload = {
                    deviceId: deviceIpAddress,
                    isUpdate: true
                };
                Object.keys(selectedRows).forEach(field => {
                    if (selectedRows[field]) {
                        payload[field] = 0;
                    }
                });
                url = UPDATE_FLOWREGEX_STATS;
            }

            const response = await axios.post(url, payload);

            if (response?.statusCode === 200) {
                toast.success("Successfully cleared stats", {
                    toastId: "clear-flowregex-success",
                    pauseOnFocusLoss: false
                });
                dispatch(getFlowregexStatData(deviceIpAddress));
                setSelectedRows({});
                return true;
            } else {
                toast.error(response?.message || "Failed to clear stats", {
                    toastId: "clear-flowregex-error",
                    pauseOnFocusLoss: false
                });
                return false;
            }
        } catch (error) {
            toast.error("Something went wrong", {
                toastId: "clear-flowregex-error",
                pauseOnFocusLoss: false
            });
            return false;
        } finally {
            setIsClearing(false);
        }
    };

    // Expose necessary data and functions to parent
    React.useEffect(() => {
        if (handleClearStats) {
            handleClearStats({
                clearStats,
                hasSelectedRows,
                isClearing
            });
        }
    }, [hasSelectedRows, isClearing]);

    return (
        <div className="card border-2 p-2">
            <Table hover bordered striped>
                <thead>
                    <tr onMouseEnter={() => setHoveredRow('header')} onMouseLeave={() => setHoveredRow(null)}>
                        <th style={{ width: '50px', padding: '8px' }}>
                            <Input
                                type="checkbox"
                                style={{ 
                                    visibility: (hoveredRow === 'header' || hasSelectedRows) ? 'visible' : 'hidden',
                                    margin: 0
                                }}
                                checked={Object.keys(flowregexstatdata || {}).length > 0 && 
                                    Object.keys(flowregexstatdata).every(key => selectedRows[key])}
                                onChange={() => {
                                    const allSelected = Object.keys(flowregexstatdata || {}).every(key => selectedRows[key]);
                                    const newSelection = {};
                                    Object.keys(flowregexstatdata || {}).forEach(key => {
                                        newSelection[key] = !allSelected;
                                    });
                                    setSelectedRows(newSelection);

                                    const selectedFields = {};
                                    if (!allSelected) {
                                        Object.keys(flowregexstatdata || {}).forEach(key => {
                                            selectedFields[key] = flowregexstatdata[key];
                                        });
                                    }
                                }}
                            />
                        </th>
                        <th style={{ padding: '8px' }}>Field</th>
                        <th style={{ padding: '8px' }}>Value</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(flowregexstatdata || {}).map(([field, value], index) => (
                        <tr 
                            key={index}
                            onMouseEnter={() => setHoveredRow(index)}
                            onMouseLeave={() => setHoveredRow(null)}
                        >
                            <td style={{ width: '50px', padding: '8px' }}>
                                <Input
                                    type="checkbox"
                                    style={{ 
                                        visibility: (hoveredRow === index || hasSelectedRows) ? 'visible' : 'hidden',
                                        margin: 0
                                    }}
                                    checked={selectedRows[field] || false}
                                    onChange={() => handleCheckboxChange(field)}
                                />
                            </td>
                            <td style={{ padding: '8px' }}>{field}</td>
                            <td style={{ padding: '8px' }}>{value || 0}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
}

export default Flowregexstats;