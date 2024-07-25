import React, { useState, useEffect } from "react";
import { Row, Col, Input, ListGroup, ListGroupItem, Button } from "reactstrap";
import axios from "axios";
import InterfaceList from "./InterfaceList/index";
import { useAdvancedPacketBroker } from "../Context/Context";
import { DOMAIN , PORT_8081, PROTOCOL } from "../../../../../helpers/url_helper";

const SecondColumnIndex = () => {
    const { selectedDevice, setSelectedDevice , deviceId ,setDeviceId} = useAdvancedPacketBroker();
    const [searchTerm, setSearchTerm] = useState("");
    const [devices, setDevices] = useState([]);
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

                const deviceListResponse = response.deviceListResponseDTO.map(device => ({
                    id: device.id,
                    deviceId: device.deviceId,
                    osVersion: device.osVersion,
                    status: device.status,
                    productName: device.systemInfo.productName,
                    serialNumber: device.systemInfo.serialNumber,
                    manufacturer: device.systemInfo.manufacturer,
                    vendorName: device.systemInfo.vendorName,
                    uptime: device.systemInfo.uptime
                }));

                setDeviceList(deviceListResponse);
                setDevices(response.deviceListResponseDTO || []);
            } catch (error) {
                console.error("Error fetching device data:", error);
            }
        };

        fetchDevices();
    }, []);

    const handleDeviceClick = (deviceId) => {
        console.log("deviceId", deviceId);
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
            <div className="p-2" style={{ height: '100vh' }}>
                <Row className="justify-content-evenly">
                    <Col lg={12}>
                        {!showInterfaceList ? (
                            <div>
                                <Input
                                    className="form-control me-auto"
                                    type="text"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                                <div className="mt-1">
                                    <ListGroup>
                                        {deviceList?.map((device) => (
                                            <ListGroupItem key={device.id} onClick={() => handleDeviceClick(device.deviceId)}>
                                                {device.deviceId}
                                            </ListGroupItem>
                                        ))}
                                    </ListGroup>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <Button color="secondary" onClick={handleBackClick}>Back to Device List</Button>
                                <div className="mt-1">
                                    <InterfaceList searchTerm={searchTerm} deviceId={selectedDevice} />
                                </div>
                            </div>
                        )}
                    </Col>
                </Row>
            </div>
        </React.Fragment>
    );
};

export default SecondColumnIndex;