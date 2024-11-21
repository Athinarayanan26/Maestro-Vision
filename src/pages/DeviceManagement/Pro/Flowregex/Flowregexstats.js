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

    const staticFields = [
        "Flow Regex Cache Node Alloc",
        "Flow Regex Cache Node Alloc Fail", 
        "Flow Regex Cache Node Release",
        "Flow Regex Pkt Node Alloc Fail",
        "Flow Regex Timer Delete",
        "Flow Regex Timer Submit",
        "Flow Regex Timer Submit Fail",
        "Online Session Num",
        "Total Cache Num"
    ];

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
            staticFields.forEach(key => {
                if (newSelection[key]) {
                    selectedFields[key] = flowregexstatdata?.[key] || 0;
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
            const allFieldsSelected = staticFields.length > 0 && 
                staticFields.every(key => selectedRows[key]);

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
            <Table hover bordered striped>
                <thead>
                    <tr onMouseEnter={() => setHoveredRow('header')} onMouseLeave={() => setHoveredRow(null)}>
                        <th className="align-middle text-center" style={{ width: '50px', padding: '8px' }}>
                            <Input
                                type="checkbox"
                                style={{ 
                                    visibility: (hoveredRow === 'header' || hasSelectedRows) ? 'visible' : 'hidden',
                                    margin: 0
                                }}
                                checked={staticFields.length > 0 && 
                                    staticFields.every(key => selectedRows[key])}
                                onChange={() => {
                                    const allSelected = staticFields.every(key => selectedRows[key]);
                                    const newSelection = {};
                                    staticFields.forEach(key => {
                                        newSelection[key] = !allSelected;
                                    });
                                    setSelectedRows(newSelection);
                                }}
                            />
                        </th>
                        <th className="align-middle text-center" style={{ padding: '8px' }}>Field</th>
                        <th className="align-middle text-center" style={{ padding: '8px' }}>Value</th>
                    </tr>
                </thead>
                <tbody>
                    {staticFields.map((field, index) => (
                        <tr 
                            key={index}
                            onMouseEnter={() => setHoveredRow(index)}
                            onMouseLeave={() => setHoveredRow(null)}
                        >
                            <td className="align-middle text-center" style={{ width: '50px', padding: '8px' }}>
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
                            <td className="align-middle text-center" style={{ padding: '8px' }}>{field}</td>
                            <td className="align-middle text-center" style={{ padding: '8px' }}>
                                {!flowregexstatdata ? (
                                    <Spinner size="sm" style={{ width: '20px', height: '20px' }} />
                                ) : (
                                    flowregexstatdata[field] || 0
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        );
}

export default Flowregexstats;