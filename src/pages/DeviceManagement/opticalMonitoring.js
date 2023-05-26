/**
@CreatedBy        : Vasanth V
@CreatedTime      : May 26 2023
@ModifiedBy       : Vasanth V
@ModifiedTime     : May 26 2023
@Description      : This file contain Optical Monitoring Contant 
**/


import { Card, CardBody, CardHeader, Col, Container, Row, Table } from "reactstrap";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";



function OpticalMonitoring() {

    const memory_usage = [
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

    const thermal_usage = [
        {
            name: "Warning",
            data: [45000, 45000, 45000, 45000, 45000, 45000, 45000],
        },
        {
            name: "Error",
            data: [55000, 55000, 55000, 55000, 55000, 55000, 55000],
        },
        {
            name: "Shutdown",
            data: [60000, 60000, 60000, 60000, 60000, 60000, 60000],
        },
        {
            name: "Temperature",
            data: [38000, 26500, 27500, 27000, 32500, 40000, 27500],
        },
    ];


    return (
        <Container fluid>
            <Row className="Row-margin" >
                <Col lg={12} >
                    <Card>
                        <CardHeader>
                            <h4 className="card-title mb-0">PIU</h4>
                        </CardHeader>
                        <CardBody>
                            
                        </CardBody>
                    </Card>
                </Col>
            </Row>
            <Row  >
                <Col lg={6} >
                    <Card>
                        <CardHeader>
                            <h4 className="card-title mb-0">Thermal</h4>
                        </CardHeader>
                        <CardBody>
                            <div>
                                <BasicLineCharts
                                    data={thermal_usage}
                                    dataColors='["--vz-primary","--vz-warning","--vz-danger","--vz-success"]'
                                />
                            </div>
                        </CardBody>
                    </Card>

                </Col>
                <Col lg={6} >
                    <Card>
                        <CardHeader>
                            <h4 className="card-title mb-0">Memory Usage</h4>
                        </CardHeader>
                        <CardBody>
                            <SplineAreaChart
                                data={memory_usage}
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