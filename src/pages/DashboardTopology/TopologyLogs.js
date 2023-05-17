import { React, useEffect } from "react";
import SampleLogs from "./sample-logs.json";
import { Row, Col, Container } from 'react-bootstrap';
import { getAlarmsData } from "../../store/TopologyLogs/action";
import { connect, useDispatch, useSelector } from "react-redux";
import moment from 'moment';

SampleLogs.sampleLogs.concat(SampleLogs.sampleLogs)

const TopologyLogs = (props) => {
  const dispatch = useDispatch();
  const s = { x: [], y: [], z: [] };
  useEffect(() => {
    let interval = setInterval(() => {
      dispatch(getAlarmsData())
    }, 2000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const AlarmsLogData = useSelector((state) => {
    return state.TopologyLogsData.getAlarmsData;
  });
  console.log("interfaceConfigData************************************************", AlarmsLogData)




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
            {AlarmsLogData.map((log) => (
              <p key={log}>{moment(log.approvedDate).format('DD-MM-YYYY, h:mm:ss a')}</p>
            ))}
          </Col>
          <Col>
            {AlarmsLogData.map((log) => (
              <p key={log}>{log.deviceId}</p>
            ))}
          </Col>
          <Col>
            {AlarmsLogData.map((log) => (
              <p key={log}>{log.severity}</p>
            ))}
          </Col>
          <Col>
            {AlarmsLogData.map((log) => (
              <p key={log}>{log.alarmType}</p>
            ))}
          </Col>
          <Col>
            {AlarmsLogData.map((log) => (
              <p key={log}>{log.description}</p>
            ))}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TopologyLogs;
