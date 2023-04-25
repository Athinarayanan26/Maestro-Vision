import { React, useEffect } from "react";
import SampleLogs from "./sample-logs.json";
import { Row, Col, Container } from 'react-bootstrap';
const s = { x: [], y: [], z: [] };

SampleLogs.sampleLogs.concat(SampleLogs.sampleLogs)

const TopologyLogs = (props) => {
  // useEffect(() => {
  //   let interval = setInterval(() => {
  //     const res = SampleLogs.logs;
  //     console.log("result", res);
  //   }, 2000);
  //   return () => {
  //     clearInterval(interval);
  //   };
  // }, []);
  return (
    <div>
      <Container fluid>
      <Row className="d-flex justify-content-between fs-4 text-primary fw-bold" style={{ position: "sticky", top: 0 }}>
          <Col>
            <p>Timestamp</p>
          </Col>
          <Col>
            <p>Device</p>
          </Col>
          <Col>
            <p>Severity</p>
          </Col>
          <Col>
            <p>Alarm Type</p>
          </Col>
          <Col>
            <p>Description</p>
          </Col>
        </Row>
        <Row className="d-flex justify-content-between">
          <Col>
            {SampleLogs.logs.map((log) => (
              <p key={log}>{log.timestamp}</p>
            ))}
          </Col>
          <Col>
            {SampleLogs.logs.map((log) => (
              <p key={log}>{log.device}</p>
            ))}
          </Col>
          <Col>
            {SampleLogs.logs.map((log) => (
              <p key={log}>{log.severity}</p>
            ))}
          </Col>
          <Col>
            {SampleLogs.logs.map((log) => (
              <p key={log}>{log.alarmType}</p>
            ))}
          </Col>
          <Col>
            {SampleLogs.logs.map((log) => (
              <p key={log}>{log.description}</p>
            ))}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TopologyLogs;
