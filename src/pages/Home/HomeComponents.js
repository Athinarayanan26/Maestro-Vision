import React from "react";
import { SplineAreaChart } from "../Charts/AreaCharts";
import user from "../../assets/images/users/avatar-2.jpg";
import { Link } from "react-router-dom";
import { Card, CardBody, CardHeader, Col, Container, Row } from "reactstrap";
const HomeComponents = (props) => {
  return (
    <>
      <Container fluid>
        <Row>
          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Spline Area Chart</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart dataColors='["--vz-primary", "--vz-success"]' />
              </CardBody>
            </Card>
          </Col>

          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Spline Area Chart</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart dataColors='["--vz-primary", "--vz-success"]' />
              </CardBody>
            </Card>
          </Col>

          <Col lg={4}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Spline Area Chart</h4>
              </CardHeader>
              <CardBody>
                <SplineAreaChart dataColors='["--vz-primary", "--vz-success"]' />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default HomeComponents;
