import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    Table,
    Col,
    Row,
    Input,
    Button,
    Spinner
} from "reactstrap";
import { getFlowregexStatData } from "../../../../store/AdvancedPacketBroker/action";
import { UPDATE_FLOWREGEX_CONFIG_DATA } from "../../../../helpers/url_helper";

function Flowregexstats() {
    document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | FLOWREGEX Statistics";

    const [selectedRows, setSelectedRows] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const flowregexstatdata = useSelector(
        (state) => state.AdvancedPP_reducer.pro_getflowregexstat
    );

    useEffect(() => {
        dispatch(getFlowregexStatData(deviceIpAddress));
    }, [dispatch]);

    const handleCheckboxChange = (id) => {
        setSelectedRows(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        const selectedFields = {};
        Object.keys(selectedRows).forEach(key => {
            if (selectedRows[key]) {
                selectedFields[key] = flowregexstatdata[key];
            }
        });

        try {
            const payload = {
                deviceId: deviceIpAddress,
                isUpdate: true,
                ...selectedFields
            };

            const response = await fetch(UPDATE_FLOWREGEX_CONFIG_DATA, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (data.statusCode === 200) {
                toast.success("Successfully updated selected fields", {
                    toastId: "update-flowregex-success",
                    pauseOnFocusLoss: false
                });
                dispatch(getFlowregexStatData(deviceIpAddress));
                setSelectedRows({});
            } else {
                toast.error(data.message, {
                    toastId: "update-flowregex-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Something went wrong", {
                toastId: "update-flowregex-error",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    // Split data into two equal parts
    const allFields = Object.keys(flowregexstatdata || {});
    const midPoint = Math.ceil(allFields.length / 2);
    const firstHalf = allFields.slice(0, midPoint);
    const secondHalf = allFields.slice(midPoint);

    return (
        <>
            <div className="card border-2 p-2">
                <Row>
                    <Col md={6}>
                        <Table className="align-middle mb-4" hover bordered striped>
                            <tbody>
                                {firstHalf.map((field, index) => (
                                    <tr key={index}>
                                        <td style={{width: '50px'}}>
                                            <Input
                                                type="checkbox"
                                                checked={selectedRows[field] || false}
                                                onChange={() => handleCheckboxChange(field)}
                                            />
                                        </td>
                                        <td>{field}</td>
                                        <td>{flowregexstatdata?.[field] || 0}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Col>
                    <Col md={6}>
                        <Table className="align-middle mb-4" hover bordered striped>
                            <tbody>
                                {secondHalf.map((field, index) => (
                                    <tr key={index}>
                                        <td style={{width: '50px'}}>
                                            <Input
                                                type="checkbox"
                                                checked={selectedRows[field] || false}
                                                onChange={() => handleCheckboxChange(field)}
                                            />
                                        </td>
                                        <td>{field}</td>
                                        <td>{flowregexstatdata?.[field] || 0}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Col>
                </Row>
                <Row>
                    <Col className="text-end">
                        <Button
                            color="success"
                            onClick={handleSave}
                            disabled={isSaving || Object.keys(selectedRows).length === 0 || !Object.values(selectedRows).some(Boolean)}
                        >
                            {isSaving ? <Spinner size="sm" /> : <i className="ri-save-line" />}
                        </Button>
                    </Col>
                </Row>
            </div>
        </>
    );
}

export default Flowregexstats;