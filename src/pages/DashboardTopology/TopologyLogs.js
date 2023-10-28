import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getAlarmsData } from "../../store/TopologyLogs/action";
import * as moment from "moment";
//import "moment-timezone";

const TopologyLogs = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "DPB-NMS"
      : "DPB-EMS" + " | Events";
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const tableHeaders = ["Timestamp", "Device", "Event Type", "Description"];

  useEffect(() => {
    dispatch(getAlarmsData());
  }, []);

  const AlarmsLogData = useSelector((state) => {
    return state.TopologyLogsData?.getAlarmsData;
  });

  useEffect(() => {
    if (AlarmsLogData?.length > 0) {
      setLoading(false);
    }
  }, [AlarmsLogData]);

  var logstabledata = ``;
  if (AlarmsLogData !== undefined) {
    Object.values(AlarmsLogData).map((data, index) => {
      var createddata = moment
        .utc(data.createdDate)
        .format("DD-MM-YYYY HH:MM:SS A");

      //var createddata = moment(data.createdDate).format("DD-MM-YYYY h:mm:ss a");
      logstabledata += `<tr className="hover-effect">
      <td align="center">${createddata}</td>
      <td align="center">${data.deviceId}</td>
      <td align="center">${data.alarmType}</td>
      <td align="center">${data.description}</td>
      </tr>`;
    });
  }

  return (
    <>
      <Container fluid className="mt-4 ">
        <Row>
          <Col lg={12} className="mt-4">
            <Card>
              <div className="table-responsive table-card mb-1 mt-4">
                <table
                  className="table align-middle table-nowrap"
                  id="customerTable"
                >
                  <thead align="center" className="table-light">
                    <tr>
                      {tableHeaders.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  {loading ? (
                    <td colSpan={8}>
                      <Loader />
                    </td>
                  ) : (
                    <tbody
                      className="list form-check-all"
                      dangerouslySetInnerHTML={{ __html: logstabledata }}
                    >
                      {/* {Array.isArray(AlarmsLogData)
                        ? AlarmsLogData.map((log, index) => (
                            <tr key={index} className="hover-effect">
                              <td align="center">
                                {log?.createdDate.replace("T", " ")}
                              </td>

                              <td align="center">{log?.deviceId || "-"}</td>
                              <td align="center">{log?.alarmType}</td>
                              <td align="center">
                                {log?.description === " null"
                                  ? "-"
                                  : log?.description}
                              </td>
                            </tr>
                          ))
                        : null} */}
                    </tbody>
                  )}
                </table>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TopologyLogs;
