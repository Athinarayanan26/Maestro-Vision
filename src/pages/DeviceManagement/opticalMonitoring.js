


import { Card, CardBody, CardHeader, Col, Container, Row, Table } from "reactstrap";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import OpticalMonitoringPiu from "./opticalManagementPiu";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getOpticalMonitorData } from "../../store/OpticalManagement/action";
import { useParams } from 'react-router-dom';




function OpticalMonitoring() {

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        let interval = setInterval(() => {
            dispatch(getOpticalMonitorData(
                deviceIpAddress))
        }, 5000);
        return () => {
            clearInterval(interval);
        };
    }, []);



    const memoryusage = [
        {
            name: "Used",
            data: [30, 40, 30, 30, 40, 40, 40],
        },
        {
            name: "Free",
            data: [70, 60, 70, 70, 60, 60, 60],
        },
        {
            name: "Total",
            data: [100, 100, 100, 100, 100, 100, 100],
        },
    ];

    // const thermal_usage = [
    //     {
    //         name: "Warning",
    //         data: [45000, 45000, 45000, 45000, 45000, 45000, 45000],
    //     },
    //     {
    //         name: "Error",
    //         data: [55000, 55000, 55000, 55000, 55000, 55000, 55000],
    //     },
    //     {
    //         name: "Shutdown",
    //         data: [60000, 60000, 60000, 60000, 60000, 60000, 60000],
    //     },
    //     {
    //         name: "Temperature",
    //         data: [38000, 26500, 27500, 27000, 32500, 40000, 27500],
    //     },
    // ];





    return (
        <Container fluid>
            <Row className="Row-margin">
                <OpticalMonitoringPiu />
            </Row>

            <Row className="mt-4"> {/* Add mt-4 class for top margin */}
                <Col lg={6}>
                    <Card>
                        <CardHeader>
                            <h4 className="card-title mb-1">Thermal</h4>
                        </CardHeader>
                        <CardBody>
                            <div>
                                {/* <BasicLineCharts
            data={thermal_usage}
            dataColors={["--vz-primary", "--vz-warning", "--vz-danger", "--vz-success"]}
          /> */}
                            </div>
                        </CardBody>
                    </Card>
                </Col>
                <Col lg={6}>
                    <Card>
                        <CardHeader>
                            <h4 className="card-title mb-1">Memory Usage</h4>
                        </CardHeader>
                        <CardBody>
                            <SplineAreaChart
                                data={memoryusage}
                                dataColors='["--vz-primary", "--vz-success"]'
                            />
                        </CardBody>
                    </Card>
                </Col>
            </Row>

        </Container>
    )
}

export default OpticalMonitoring;