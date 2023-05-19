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



  return (
    <div>
      <Container fluid>
        <Row className="d-flex justify-content-between fs-4 text-primary fw-bold" style={{ position: "sticky", top: 0 }}>
          <table  >
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Device</th>
                <th>Event Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody className="LogTable"  >
              {AlarmsLogData.map((log) => (
                <tr key={log}>
                  <td >{moment(log.createdDate).format('MMM DD, YYYY @ hh:mm:ss A')}</td>
                  <td>{log.deviceId || "-"}</td>
                  <td>{log.alarmType}</td>
                  <td>{log.description === null ? "-" : log.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Row>
      </Container>
    </div>
  );
};

export default TopologyLogs;
