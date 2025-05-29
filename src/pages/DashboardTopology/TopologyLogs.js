import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getAlarmsData } from "../../store/TopologyLogs/action";
import CommonModal from "../../Components/Common/CommonModal";

const TopologyLogs = () => {
  document.title =
    process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS | Events";

  const dispatch = useDispatch();
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState();

  const EventLogList = useSelector(
    (state) => state.TopologyLogsData?.eventLogList?.logs
  );

  useEffect(() => {
    dispatch(getAlarmsData());
  }, [dispatch]);

  const showDetails = (item) => {
    setSelectedDetails(item);
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);
    setSelectedDetails();
  };

  if (!EventLogList) return <Loader />;

  return (
    <Container fluid>
      <Row>
        <Col lg={12} style={{ paddingTop: "50px" }}>
          <Card>
            <div>
              <table className="table align-left" id="customerTable">
                <thead>
                  <tr>
                    <th>Device ID</th>
                    <th>Alarm Type</th>
                    <th>Created Date</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {EventLogList.map((item, index) => (
                    <tr key={index}>
                      <td>{item.deviceId}</td>
                      <td>{item.alarmType || item.eventType}</td>
                      <td>
                        {new Date(
                          item.eventTime || item.createdDate
                        ).toLocaleString()}
                      </td>
                      <td>
                        {/* <i
                          className={
                            item?.status === 200
                              ? "ri-check-fill success-icon fs-22"
                              : "ri-close-fill failure-icon fs-22"
                          }
                        ></i> */}
                        <p style={{ marginLeft: "20px" }}>
                          {item?.description}
                        </p>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-success edit-item-btn"
                          onClick={() => showDetails(item)}
                        >
                          Show Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Popup Modal */}
              {selectedDetails && (
                <CommonModal
                  isOpen={popupVisible}
                  toggle={() => closePopup()}
                  title={(
                    selectedDetails.alarmType || selectedDetails.eventType
                  )
                    ?.replace(/_/g, " ")
                    // .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                  size="lg"
                  style={{ maxWidth: "500px" }}
                >
                  <div style={{ maxHeight: "500px", overflowY: "auto" }}>
                    <table className="table table-bordered w-100">
                      <tbody>
                        {Object.entries(selectedDetails)
                          .filter(
                            ([_, value]) =>
                              value !== null && value !== undefined
                          )
                          .map(([key, value]) => (
                            <tr key={key}>
                              <td>
                                <b>
                                  {key
                                    .replace(/_/g, " ")
                                    .toLowerCase()
                                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                                  :
                                </b>
                              </td>
                              <td
                                style={{
                                  whiteSpace: "pre-wrap",
                                  wordBreak: "break-word",
                                }}
                              >
                                {typeof value === "object"
                                  ? JSON.stringify(value, null, 2)
                                  : key.toLowerCase().includes("date") ||
                                    key.toLowerCase().includes("time")
                                  ? new Date(value).toLocaleString()
                                  : value?.toString()}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CommonModal>
              )}
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TopologyLogs;
