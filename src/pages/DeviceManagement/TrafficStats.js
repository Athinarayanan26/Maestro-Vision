import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getDeviceStatsInfoAction } from "../../store/DevicesList/action";
import { SimplePie } from "../Charts/PieCharts";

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
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;

  useEffect(() => {
    dispatch(getDeviceStatsInfoAction(deviceIpAddress));
    console.log("here");
  }, [dispatch]);

  const devicestatsdata = useSelector(
    (state) => state.DevicesListData.devicestatsdata
  );

  console.log(devicestatsdata);

  const interfaceStatisticsInfo = [];
  const xconnectStatisticsInfo = [];

  if (devicestatsdata != undefined) {
    for (const keys in devicestatsdata) {
      if (keys === "interfaceStatistics") {
        Object.keys(devicestatsdata[keys]).map((key, index) => {
          interfaceStatisticsInfo.push(devicestatsdata[keys][key]);
        });
      }
      if (keys === "xconnectStatistics") {
        //xconnectStatisticsInfo.push(devicestatsdata[keys]);
        Object.keys(devicestatsdata[keys]).map((key) => {
          Object.keys(devicestatsdata[keys][key]).map((key2, index) => {
            if (key2 != "mode") {
              xconnectStatisticsInfo.push({
                xconnect: key,
                ports: key2,
                interfaceName:
                  devicestatsdata[keys][key][key2]["interfaceName"] != null
                    ? devicestatsdata[keys][key][key2]["interfaceName"]
                    : "",
                packetIn:
                  devicestatsdata[keys][key][key2]["counter"]["packetIn"] !=
                  null
                    ? devicestatsdata[keys][key][key2]["counter"]["packetIn"]
                    : "",
                packetInError:
                  devicestatsdata[keys][key][key2]["counter"][
                    "packetInError"
                  ] != null
                    ? devicestatsdata[keys][key][key2]["counter"][
                        "packetInError"
                      ]
                    : "",
                packetInError:
                  devicestatsdata[keys][key][key2]["counter"][
                    "packetInDiscard"
                  ] != null
                    ? devicestatsdata[keys][key][key2]["counter"][
                        "packetInDiscard"
                      ]
                    : "",
                packetOut:
                  devicestatsdata[keys][key][key2]["counter"]["packetOut"] !=
                  null
                    ? devicestatsdata[keys][key][key2]["counter"]["packetOut"]
                    : "",
                packetOutError:
                  devicestatsdata[keys][key][key2]["counter"][
                    "packetOutError"
                  ] != null
                    ? devicestatsdata[keys][key][key2]["counter"][
                        "packetOutError"
                      ]
                    : "",
                packetOutDiscard:
                  devicestatsdata[keys][key][key2]["counter"][
                    "packetOutDiscard"
                  ] != null
                    ? devicestatsdata[keys][key][key2]["counter"][
                        "packetOutDiscard"
                      ]
                    : "",
              });
            }
          });
        });
      }
    }
  }

  return (
    <>
      {" "}
      <Container fluid>
        <Row>
          {" "}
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
                        <th scope="col">XConnect</th>
                        <th scope="col">Ports</th>
                        <th scope="col">Interface Name</th>
                        <th scope="col">Packet In</th>
                        <th scope="col">Packet Out</th>
                        <th scope="col">Packet In Error</th>
                        <th scope="col">Packet Out Error</th>
                        <th scope="col">Packet Out Discard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <>
                        {xconnectStatisticsInfo.map((item, index) => (
                          <tr key={index}>
                            <td>{index}</td>
                            <td>{item.xconnect}</td>
                            <td>{item.ports}</td>
                            <td>{item.interfaceName}</td>
                            <td>{item.packetIn}</td>
                            <td>{item.packetOut}</td>
                            <td>{item.packetInError}</td>
                            <td>{item.packetOutError}</td>
                            <td>{item.packetOutDiscard}</td>
                          </tr>
                        ))}
                      </>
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
                        <th scope="col">Interface Name</th>
                        <th scope="col">packetIn</th>
                        <th scope="col">packetInError</th>
                        <th scope="col">packetInDiscard</th>
                        <th scope="col">packetOut</th>
                        <th scope="col">packetOutError</th>
                        <th scope="col">packetOutDiscard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <>
                        {interfaceStatisticsInfo.map((item, index) => (
                          <tr key={index}>
                            <td>{index}</td>
                            <td className="fw-medium">
                              <span className="badge fs-14 bg-success">
                                {item.interfaceName}
                              </span>
                            </td>
                            <td>{item.counter.packetIn}</td>
                            <td>{item.counter.packetInError}</td>
                            <td>{item.counter.packetInDiscard}</td>
                            <td>{item.counter.packetOut}</td>
                            <td>{item.counter.packetOutError}</td>
                            <td>{item.counter.packetOutDiscard}</td>
                          </tr>
                        ))}
                      </>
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
