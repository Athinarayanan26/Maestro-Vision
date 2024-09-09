import React from "react";
import { Container, Row, Col, Card, CardBody, CardHeader, Table, Button } from "reactstrap";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import Chart from "react-apexcharts";

const Systemstatus = () => {
    const deviceIpAddress = useParams().id;
    const [systemStatus, setSystemStatus] = useState(null);
    const [viewMode, setViewMode] = useState("table"); // "table" or "chart"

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

    const renderCPUTable = (data) => {
        const cores = Object.entries(data).filter(([key]) => key !== 'Worker Cpu');
        const workerCpu = data['Worker Cpu'];

        return (
            <Card>
                <CardHeader>
                    CPU
                    <Button color="primary" size="sm" className="ml-2" onClick={() => setViewMode("table")}>Table</Button>
                    <Button color="secondary" size="sm" className="ml-2" onClick={() => setViewMode("chart")}>Chart</Button>
                </CardHeader>
                {viewMode === "table" ? (
                    <div className="table-responsive">
                        <Table bordered>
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
                    <Chart
                        options={{
                            chart: {
                                type: 'bar'
                            },
                            xaxis: {
                                categories: [...cores.map(([core]) => core), 'Worker CPU']
                            }
                        }}
                        series={[{
                            name: 'Usage',
                            data: [...cores.map(([_, usage]) => parseFloat(usage).toFixed(1)), parseFloat(workerCpu).toFixed(1)]
                        }]}
                        type="bar"
                        height={350}
                    />
                )}
            </Card>
        );
    };

    const renderDiskTable = (data) => {
        return (
            <Card>
                <CardHeader>
                    Disk
                    <Button color="primary" size="sm" className="ml-2" onClick={() => setViewMode("table")}>Table</Button>
                    <Button color="secondary" size="sm" className="ml-2" onClick={() => setViewMode("chart")}>Chart</Button>
                </CardHeader>
                {viewMode === "table" ? (
                    <Table bordered>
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
                    <Chart
                        options={{
                            chart: {
                                type: 'bar'
                            },
                            xaxis: {
                                categories: Object.keys(data)
                            }
                        }}
                        series={[{
                            name: 'Usage',
                            data: Object.values(data).map(info => parseFloat(info.Usage).toFixed(1))
                        }]}
                        type="bar"
                        height={350}
                    />
                )}
            </Card>
        );
    };

    const renderMemoryTable = (data) => {
        return (
            <Card>
                <CardHeader>
                    Memory
                    <Button color="primary" size="sm" className="ml-2" onClick={() => setViewMode("table")}>Table</Button>
                    <Button color="secondary" size="sm" className="ml-2" onClick={() => setViewMode("chart")}>Chart</Button>
                </CardHeader>
                {viewMode === "table" ? (
                    <Table bordered>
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
                    <Chart
                        options={{
                            chart: {
                                type: 'bar'
                            },
                            xaxis: {
                                categories: ['RAM', 'Swap']
                            }
                        }}
                        series={[{
                            name: 'Usage',
                            data: [parseFloat(data.Usage).toFixed(1), parseFloat(data.swap.Usage).toFixed(1)]
                        }]}
                        type="bar"
                        height={350}
                    />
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
                {systemStatus["Display Type"] && (
                   
                        <Row className="align-items-center">
                            <Col>
                                <strong className="d-flex">
                                    <h5>Display Type:</h5>
                                    <h5 className="ml-2">{systemStatus["Display Type"]}</h5>
                                </strong>
                            </Col>
                        </Row>
                    
                )}
                    {systemStatus?.CPU && renderCPUTable(systemStatus?.CPU)}
                    {systemStatus?.Disk && renderDiskTable(systemStatus?.Disk)}
                    {systemStatus?.Memory && renderMemoryTable(systemStatus?.Memory)}
                  
                </Col>
            </Row>
    );
};

export default Systemstatus;
