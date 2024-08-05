import React, { useState, useEffect, useCallback } from "react";
import { Row, Col, Input, Button, Form, FormGroup, Label } from "reactstrap";
import axios from "axios";
import InterfaceList from "./InterfaceList/index";
import { useAdvancedPacketBroker } from "../Context/Context";
import { DOMAIN , PORT_8081, PROTOCOL } from "../../../../../helpers/url_helper";

const SecondColumnIndex = () => {
    const { selectedDevice, setSelectedDevice , deviceId ,setDeviceId , collapseInterface , setCollapseInterface , collapseConfigPane ,setCollapseConfigPane} = useAdvancedPacketBroker();
    const [searchTerm, setSearchTerm] = useState("");
    const [deviceList, setDeviceList] = useState([]);
    const [filteredDeviceList, setFilteredDeviceList] = useState([]);
    const [showInterfaceList, setShowInterfaceList] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    
    const handleSearch = (event) => {
        const searchValue = event.target.value;
        setSearchTerm(searchValue);
        if (searchValue) {
            const filteredDevices = deviceList.filter(device => 
                device.deviceId.toLowerCase().includes(searchValue.toLowerCase())
            );
            setFilteredDeviceList(filteredDevices);
        } else {
            setFilteredDeviceList(deviceList);
        }
    };

    useEffect(() => {
        const fetchDevices = async (page = 1) => {
            try {
                const requestBody = {
                    pageNo: page,
                    pageSize: 10,
                    sortBy: "deviceId",
                    sortOrder: "ASC",
                    deviceId: null,
                };

                const response = await axios.post(
                    `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/list`,
                    requestBody
                );

                const devices = response?.deviceListResponseDTO || [];
                setDeviceList(devices);
                setFilteredDeviceList(devices);
                setTotalPages(Math.ceil(response?.totalSize / 10));
            } catch (error) {
                console.error("Error fetching device data:", error);
            }
        };

        fetchDevices(currentPage);
    }, [currentPage]);

    const handleDeviceClick = useCallback((deviceId) => {
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
        setShowInterfaceList(true);
    }, [setSelectedDevice, setDeviceId]);

    const handleBackClick = useCallback(() => {
        setShowInterfaceList(false);
        setSelectedDevice(null);
    }, [setSelectedDevice]);

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    return (
        <React.Fragment>
            <div className="p-2" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Row className="justify-content-evenly">
                    <Col lg={12}>
                        <div style={{ display: showInterfaceList ? 'none' : 'flex', flexDirection: 'column', height: '100%' }}>
                            <div className="hstack gap-1">  
                            <Button color="secondary" size="sm" onClick={() => setShowInterfaceList(true)}><i className="ri-arrow-right-s-line"></i></Button>
                            <Input
                                className="form-control me-auto"
                                type="text"
                                style={{ height:"30px" }}
                                placeholder="Search "
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                            </div>
                            <div className="mt-1" style={{ flex: 1, overflowY: 'auto' }}>
                                <Form>
                                    {filteredDeviceList?.map((device) => (
                                        <FormGroup check key={device.id}>
                                            <Label check>
                                                <Input type="radio" name="deviceRadio" onChange={() => handleDeviceClick(device.deviceId)} />
                                                {device.deviceId}
                                            </Label>
                                        </FormGroup>
                                    ))}
                                </Form>
                            </div>
                            <div>
                                <div className="hstack gap-1">
                                    <Button 
                                        color="secondary" 
                                        size="sm"
                                        onClick={() => handlePageChange(currentPage - 1)} 
                                        disabled={currentPage === 1}
                                    >
                                        <i className="ri-arrow-left-s-line"></i>
                                    </Button>
                                    <Button 
                                        color="secondary" 
                                        size="sm"
                                        onClick={() => handlePageChange(currentPage + 1)} 
                                        disabled={currentPage === totalPages}
                                    >
                                        <i className="ri-arrow-right-s-line"></i>
                                    </Button>
                                    <Input
                                        type="number"
                                        value={currentPage}
                                        onChange={(e) => handlePageChange(Number(e.target.value))}
                                        min={1}
                                        size="sm"
                                        max={totalPages}
                                        style={{ width: '40px' , textAlign:"center" , height:"30px" }}
                                    />
                                </div>
                                <span style={{ marginLeft: '20px' }} >
                                    Page {currentPage} of {totalPages}
                                </span>
                            </div>
                        </div>
                        <div style={{ display: showInterfaceList ? 'block' : 'none' }}>
                            <div className="mt-1">
                                <InterfaceList searchTerm={searchTerm} deviceId={selectedDevice} handleBackClick={handleBackClick} />
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>
        </React.Fragment>
    );
};

export default SecondColumnIndex;