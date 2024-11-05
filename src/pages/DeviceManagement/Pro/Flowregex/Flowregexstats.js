import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { Table, Input } from "reactstrap";
import { getFlowregexStatData } from "../../../../store/AdvancedPacketBroker/action";
import NoDataFound from "../NoData";

function Flowregexstats({ onSaveData }) { 
    document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | FLOWREGEX Statistics";

    const [selectedRows, setSelectedRows] = useState({});
    const [hoveredRow, setHoveredRow] = useState(null);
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

            onSaveData({
                fields: selectedFields,
                deviceId: deviceIpAddress
            });

            return newSelection;
        });
    };

    if(flowregexstatdata && Object.keys(flowregexstatdata).length === 0) {
        return (
           <NoDataFound/>
        );
    }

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

                                    onSaveData({
                                        fields: selectedFields,
                                        deviceId: deviceIpAddress
                                    });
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