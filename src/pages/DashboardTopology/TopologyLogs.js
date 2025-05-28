import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getAlarmsData } from "../../store/TopologyLogs/action";

const TopologyLogs = () => {
  document.title =
    process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS | Events";

  const dispatch = useDispatch();
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState([]);

  const EventLogList = useSelector(
    (state) => state.TopologyLogsData?.eventLogList?.logs
  );

  useEffect(() => {
    dispatch(getAlarmsData());
  }, [dispatch]);

  const showDetails = (item) => {
    setSelectedDetails([item]);
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);
    setSelectedDetails([]);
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
                        <i
                          className={
                            item?.status === 200
                              ? "ri-check-fill success-icon fs-22"
                              : "ri-close-fill failure-icon fs-22"
                          }
                        ></i>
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
              {popupVisible && (
                <div style={overlayStyle} onClick={closePopup}>
                  <div style={popupStyle} onClick={(e) => e.stopPropagation()}>
                    {selectedDetails.map((item, index) => (
                      <div key={index} style={{ marginBottom: "1rem" }}>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h4 className="text-center mb-0 text-capitalize text-wrap">
                            {(item.alarmType || item.eventType)
                              ?.replace(/_/g, " ")
                              .toLowerCase()
                              .replace(/\b\w/g, (c) => c.toUpperCase())}
                          </h4>
                          <span
                            onClick={closePopup}
                            style={{
                              cursor: "pointer",
                              fontSize: "1.5rem",
                              color: "#000",
                            }}
                            aria-label="Close"
                            title="Close"
                          >
                            &times;
                          </span>
                        </div>

                        <table className="table table-bordered w-100">
                          <tbody>
                            {Object.entries(item)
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
                                        .replace(/\b\w/g, (c) =>
                                          c.toUpperCase()
                                        )}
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
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const popupStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  zIndex: 1001,
  maxWidth: "600px",
  width: "100%",
};

export default TopologyLogs;
