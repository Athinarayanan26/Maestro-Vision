import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  Table,
} from "reactstrap";

const TrafficStats = (props) => {
  return (
    <>
      {" "}
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">XConnect Stats</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Model</th>
                        <th scope="col">Serial</th>
                        <th scope="col">O/P Vol</th>
                        <th scope="col">O/P Current</th>
                        <th scope="col">O/P Power</th>
                        <th scope="col">IN Vol</th>
                        <th scope="col">IN Current</th>
                        <th scope="col">PSU State</th>
                        <th scope="col">IN Power</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">01</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">02</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-warning">Waiting</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">03</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Interface Counter Stats</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Model</th>
                        <th scope="col">Serial</th>
                        <th scope="col">O/P Vol</th>
                        <th scope="col">O/P Current</th>
                        <th scope="col">O/P Power</th>
                        <th scope="col">IN Vol</th>
                        <th scope="col">IN Current</th>
                        <th scope="col">PSU State</th>
                        <th scope="col">IN Power</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">01</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">02</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-warning">Waiting</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">03</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>Bobby Davis</td>
                        <td>Nov 14, 2021</td>
                        <td>$2,410</td>
                        <td>
                          <span className="badge bg-success">Confirmed</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TrafficStats;
