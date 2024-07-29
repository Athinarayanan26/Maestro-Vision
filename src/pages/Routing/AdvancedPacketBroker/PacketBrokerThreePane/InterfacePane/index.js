import React, { useState, useEffect } from "react";
import { Row, Col, Input, Button, Collapse, Form, FormGroup, Label } from "reactstrap";
import axios from "axios";
import InterfaceList from "./InterfaceList/index";
import { useAdvancedPacketBroker } from "../Context/Context";
import { DOMAIN , PORT_8081, PROTOCOL } from "../../../../../helpers/url_helper";

const SecondColumnIndex = () => {
    const { selectedDevice, setSelectedDevice , deviceId ,setDeviceId , collapseInterface , setCollapseInterface , collapseConfigPane ,setCollapseConfigPane} = useAdvancedPacketBroker();
    const [searchTerm, setSearchTerm] = useState("");
    const [deviceList, setDeviceList] = useState([]);
    const [showInterfaceList, setShowInterfaceList] = useState(false);
    
    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    useEffect(() => {
        const fetchDevices = async () => {
            try {
                const requestBody = {
                    pageNo: 1,
                    pageSize: 10,
                    sortBy: "deviceId",
                    sortOrder: "ASC",
                    deviceId: null,
                };

                const response = await axios.post(
                    `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/list`,
                    requestBody
                );

                setDeviceList(response.deviceListResponseDTO || []);
            } catch (error) {
                console.error("Error fetching device data:", error);
            }
        };

        fetchDevices();
    }, []);

    const handleDeviceClick = (deviceId) => {
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
        setShowInterfaceList(true);
    };

    const handleBackClick = () => {
        setShowInterfaceList(false);
        setSelectedDevice(null);
    };

    return (
        <React.Fragment>
            <div className="p-2" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Row className="justify-content-evenly">
                    <Col lg={12}>
                        <Collapse isOpen={!showInterfaceList}>
                            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                <Input
                                    className="form-control me-auto"
                                    type="text"
                                    placeholder="Search Device "
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                                <div className="mt-1" style={{ flex: 1, overflowY: 'auto' }}>
                                    <Form>
                                        {deviceList?.map((device) => (
                                            <FormGroup check key={device.id}>
                                                <Label check>
                                                    <Input type="radio" name="deviceRadio" onChange={() => handleDeviceClick(device.deviceId)} />
                                                    {device.deviceId}
                                                </Label>
                                            </FormGroup>
                                        ))}
                                    </Form>
                                </div>
                            </div>
                        </Collapse>
                        <Collapse isOpen={showInterfaceList}>
                            <div>
                                <Button color="secondary" style={{ border:"none" , borderRadius:"50%"}} onClick={handleBackClick}><i className="ri-arrow-left-s-line"></i></Button>
                                <div className="mt-1">
                                    <InterfaceList searchTerm={searchTerm} deviceId={selectedDevice} />
                                </div>
                            </div>
                        </Collapse>
                    </Col>
                </Row>
            </div>
        </React.Fragment>
    );
};

export default SecondColumnIndex;