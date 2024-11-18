import React from "react";
import {  Row, Col, Card, CardHeader, Table, Button, ButtonGroup } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import Chart from "react-apexcharts";

const Systemstatus = () => {
    const deviceIpAddress = useParams().id;
    const [systemStatus, setSystemStatus] = useState(null);
    const [viewModes, setViewModes] = useState({
        CPU: "table",
        Disk: "table",
        Memory: "table"
    });

    useEffect(() => {
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/status`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSystemStatus(response);
        })
        .catch(error => {
            console.error("There was an error fetching the system status!", error);
        });
    }, [deviceIpAddress]);

    const setViewMode = (section, mode) => {
        setViewModes(prevModes => ({
            ...prevModes,
            [section]: mode
        }));
    };

    const renderCPUTable = (data) => {
        const cores = Object.entries(data).filter(([key]) => key !== 'Worker Cpu');
        const workerCpu = data['Worker Cpu'];

        return (
            <Card>
                <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>CPU</span>
                    <ButtonGroup size="sm" className="btn-group-toggle">
                        <Button color={viewModes.CPU === "table" ? "primary" : "light"} onClick={() => setViewMode("CPU", "table")}><i className="ri-table-line"></i></Button>
                        <Button color={viewModes.CPU === "bar" ? "primary" : "light"} onClick={() => setViewMode("CPU", "bar")}><i className="ri-bar-chart-line"></i></Button>
                        <Button color={viewModes.CPU === "line" ? "primary" : "light"} onClick={() => setViewMode("CPU", "line")}><i className="ri-line-chart-line"></i></Button>
                    </ButtonGroup>
                </CardHeader>
                {viewModes.CPU === "table" ? (
                    <div className="table-responsive">
                        <Table bordered className="table-striped">
                            <thead>
                                <tr>
                                    {cores.map(([core]) => (
                                        <th key={core}>{core}</th>
                                    ))}
                                    <th>Worker CPU</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    {cores.map(([_, usage]) => (
                                        <td key={_}>{parseFloat(usage).toFixed(1)}%</td>
                                    ))}
                                    <td>{parseFloat(workerCpu).toFixed(1)}%</td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                ) : (
                   <div>
                    <h1>CPU</h1>
                   </div>
                )}
            </Card>
        );
    };

    const renderDiskTable = (data) => {
        return (
            <Card>
                <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    Disk
                    <ButtonGroup size="sm" className="ml-2 btn-group-toggle align-items-end">
                        <Button color={viewModes.Disk === "table" ? "primary" : "light"} onClick={() => setViewMode("Disk", "table")}><i className="ri-table-line"></i></Button>
                        <Button color={viewModes.Disk === "bar" ? "primary" : "light"} onClick={() => setViewMode("Disk", "bar")}><i className="ri-bar-chart-line"></i></Button>
                        <Button color={viewModes.Disk === "pie" ? "primary" : "light"} onClick={() => setViewMode("Disk", "pie")}><i className="ri-pie-chart-line"></i></Button>
                    </ButtonGroup>
                </CardHeader>
                {viewModes.Disk === "table" ? (
                    <Table bordered className="table-striped">
                        <thead>
                            <tr>
                                <th>Device</th>
                                <th>Free (GB)</th>
                                <th>Total (GB)</th>
                                <th>Usage (%)</th>
                                <th>Used (GB)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(data).map(([device, info]) => (
                                <tr key={device}>
                                    <td>{device}</td>
                                    <td>{(parseFloat(info.Free) / 1e9).toFixed(2)}</td>
                                    <td>{(parseFloat(info.Total) / 1e9).toFixed(2)}</td>
                                    <td>{parseFloat(info.Usage).toFixed(1)}</td>
                                    <td>{(parseFloat(info.Used) / 1e9).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                ) : (
                    <div>
                        <h1>Disk</h1>
                    </div>
                )}
            </Card>
        );
    };

    const renderMemoryTable = (data) => {
        return (
            <Card>
                <CardHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    Memory
                    <ButtonGroup size="sm" className="ml-2 btn-group-toggle align-items-end">
                        <Button color={viewModes.Memory === "table" ? "primary" : "light"} onClick={() => setViewMode("Memory", "table")}><i className="ri-table-line"/></Button>
                        <Button color={viewModes.Memory === "bar" ? "primary" : "light"} onClick={() => setViewMode("Memory", "bar")}><i className="ri-bar-chart-line"/></Button>
                        <Button color={viewModes.Memory === "donut" ? "primary" : "light"} onClick={() => setViewMode("Memory", "donut")}><i className="ri-pie-chart-line"/></Button>
                    </ButtonGroup>
                </CardHeader>
                {viewModes.Memory === "table" ? (
                    <Table bordered className="table-striped">
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Free (GB)</th>
                                <th>Total (GB)</th>
                                <th>Usage (%)</th>
                                <th>Used (GB)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>RAM</td>
                                <td>{(parseFloat(data.Free) / 1e9).toFixed(2)}</td>
                                <td>{(parseFloat(data.Total) / 1e9).toFixed(2)}</td>
                                <td>{parseFloat(data.Usage).toFixed(1)}</td>
                                <td>{(parseFloat(data.Used) / 1e9).toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>Swap</td>
                                <td>{(parseFloat(data.swap.Free) / 1e9).toFixed(2)}</td>
                                <td>{(parseFloat(data.swap.Total) / 1e9).toFixed(2)}</td>
                                <td>{parseFloat(data.swap.Usage).toFixed(1)}</td>
                                <td>{(parseFloat(data.swap.Used) / 1e9).toFixed(2)}</td>
                            </tr>
                        </tbody>
                    </Table>
                ) : (
                    <div>
                        <h1>Memory</h1>
                    </div>
                )}
            </Card>
        );
    };

    if (!systemStatus) {
        return <div>Loading...</div>;
    }

    return ( 
            <Row>
                <Col lg={12}>
                {/* {systemStatus["Display Type"] && (
                   
                        <Row className="align-items-center">
                            <Col>
                                <strong className="d-flex">
                                    <h5>Display Type:</h5>
                                    <h5 className="ml-2">{systemStatus["Display Type"]}</h5>
                                </strong>
                            </Col>
                        </Row>
                    
                )} */}
                    {systemStatus?.CPU && renderCPUTable(systemStatus?.CPU)}
                    {systemStatus?.Disk && renderDiskTable(systemStatus?.Disk)}
                    {systemStatus?.Memory && renderMemoryTable(systemStatus?.Memory)}
                  
                </Col>
            </Row>
    );
};

export default Systemstatus;
