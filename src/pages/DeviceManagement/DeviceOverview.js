import React from "react";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import { LineColumnArea } from "../Charts/MixedCharts";
import { MarketplaceChart } from "../Charts/MarketLineCharts";
import CountUp from "react-countup";
import { Link } from "react-router-dom";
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

const DeviceOverview = (props) => {
  const PSU_INFO = [
    {
      id: 1,
      cardColor: "primary",
      label: "PSU1",
      badge: "ri-arrow-right-up-line",
      badgeClass: "success",
      status: "RUNNING",
      color: "green",
    },
    {
      id: 2,
      cardColor: "secondary",
      label: "PSU2",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
      status: "UNPLUGGED-OR-FAILED",
      color: "red",
    },
  ];
  const PIU_INFO = [
    {
      id: 1,
      name: "piu1",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
      badgeClass: "danger",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
    },
    {
      id: 2,
      name: "piu2",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
      badgeClass: "danger",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
    },
    {
      id: 3,
      name: "piu3",
      piutype: "DCO",
      cfp2presence: "PRESENT",
      status: "PRESENT",
      color: "green",
      badgeClass: "success",
      badge: "ri-arrow-right-down-line",
      badgeClass: "success",
    },
    {
      id: 4,
      name: "piu4",
      piutype: "DCO",
      cfp2presence: "UNPLUGGED",
      status: "PRESENT",
      color: "green",
      badgeClass: "success",
      badge: "ri-arrow-right-down-line",
      badgeClass: "success",
    },
    {
      id: 5,
      name: "piu5",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
      badgeClass: "danger",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
    },
    {
      id: 6,
      name: "piu6",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
      badgeClass: "danger",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
    },
    {
      id: 7,
      name: "piu7",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
      badgeClass: "danger",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
    },
    {
      id: 8,
      name: "piu8",
      piutype: "UNKNOWN",
      cfp2presence: "UNPLUGGED",
      status: "UNPLUGGED",
      color: "red",
      badgeClass: "danger",
      badge: "ri-arrow-right-down-line",
      badgeClass: "danger",
    },
  ];

  return (
    <>
      <Container fluid>
        <Row>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">System Information</h4>
              </CardHeader>
              <CardBody>
                <Table className="align-middle table-nowrap mb-0">
                  <tbody>
                    <tr>
                      <td>MAC</td>
                      <td>e0:01:a6:aa:c6:94</td>
                    </tr>
                    <tr>
                      <td>Mac Range</td>
                      <td>131</td>
                    </tr>
                    <tr>
                      <td>Manufacture Date</td>
                      <td>07/28/2022 08:51:41</td>
                    </tr>
                    <tr>
                      <td>Manufacturer</td>
                      <td>Accton</td>
                    </tr>
                    <tr>
                      <td>Onie Version</td>
                      <td>2020.11.00.06</td>
                    </tr>
                    <tr>
                      <td>Part Number</td>
                      <td>FP3ZZ7624004A</td>
                    </tr>
                    <tr>
                      <td>Platform Name</td>
                      <td>x86_64-accton_as7716_24xc-r0</td>
                    </tr>
                    <tr>
                      <td>Product Name</td>
                      <td>7716-24SC-O-AC-F</td>
                    </tr>
                    <tr>
                      <td>Serial Number</td>
                      <td>771624SC2226044</td>
                    </tr>
                    <tr>
                      <td>vendor</td>
                      <td>Edgecore</td>
                    </tr>
                    <tr>
                      <td>Country Code</td>
                      <td>TW</td>
                    </tr>
                    <tr>
                      <td>Diag Version</td>
                      <td>0.0.0.23</td>
                    </tr>
                    <tr>
                      <td>Label Revision</td>
                      <td>R01D</td>
                    </tr>
                  </tbody>
                </Table>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Transceiver ( Total 12 )</h4>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">name</th>
                        <th scope="col">serial</th>
                        <th scope="col">vendor</th>
                        <th scope="col">model</th>
                        <th scope="col">presence</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="fw-medium">1</td>
                        <td>port0</td>
                        <td>J11820005026</td>
                        <td>Edgecore</td>
                        <td>ET7402-100AOC-3M</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">2</td>
                        <td>port1</td>
                        <td>U22AQ28</td>
                        <td>FINISAR CORP.</td>
                        <td>FTLC1154RDPL</td>
                        <td>
                          <span className="badge bg-success">PRESENT</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">3</td>
                        <td>port3</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">4</td>
                        <td>port4</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">5</td>
                        <td>port5</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">6</td>
                        <td>port6</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">7</td>
                        <td>port7</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">8</td>
                        <td>port8</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">9</td>
                        <td>port9</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">10</td>
                        <td>port10</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">11</td>
                        <td>port11</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fw-medium">12</td>
                        <td>port12</td>
                        <td> </td>
                        <td> </td>
                        <td> </td>
                        <td>
                          <span className="badge bg-success">UNPLUGGED</span>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">PIU (Total 8)</h4>
              </CardHeader>
              <CardBody>
                {PIU_INFO.map((item, key) => (
                  <Col md={4} key={key} className="mr-1">
                    <Card
                      key={key}
                      className="card-animate"
                      style={{
                        borderRadius: "5px",
                        borderBottom: "3px solid " + item.color,
                        width: "300px",
                        height: "160px",
                      }}
                    >
                      <CardBody>
                        <div className="align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h2 className="text-uppercase fw-medium text-muted text-truncate mb-0">
                              {item.name}
                            </h2>
                          </div>
                          <h5>piu-type : {item.piutype}</h5>
                          <h5>cfp2-presence : {item.cfp2presence}</h5>
                          <h5
                            className={
                              "fs-14 mb-0 mt-2 text-" + item.badgeClass
                            }
                          >
                            {item.status}
                          </h5>
                        </div>
                      </CardBody>
                    </Card>
                  </Col>
                ))}
              </CardBody>
            </Card>
          </Col>

          <Col lg={6}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">PSU (Total 2)</h4>
              </CardHeader>
              <CardBody
                style={{
                  display: "inline-flex",
                }}
              >
                {PSU_INFO.map((item, key) => (
                  <Col md={4} key={key} className="mr-1">
                    <Card
                      key={key}
                      className="card-animate"
                      style={{
                        display: "inline-flex",
                        borderRadius: "5px",
                        borderBottom: "3px solid " + item.color,
                      }}
                    >
                      <CardBody
                        style={{
                          display: "inline-flex",
                        }}
                      >
                        <div
                          className="align-items-center"
                          style={{ width: "140px", height: "100px" }}
                        >
                          <div className="flex-grow-1 overflow-hidden">
                            <h2 className="text-uppercase fw-medium text-muted text-truncate mb-0">
                              {item.label}
                            </h2>
                          </div>
                          <h5
                            className={
                              "fs-14 mb-0 mt-2 text-" + item.badgeClass
                            }
                          >
                            {item.status}
                          </h5>
                        </div>
                      </CardBody>
                    </Card>
                  </Col>
                ))}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default DeviceOverview;
