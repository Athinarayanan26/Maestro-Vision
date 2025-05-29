import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getEventLogData } from "../../store/TopologyLogs/action";
import CommonModal from "../../Components/Common/CommonModal";

const TopologyLogs = () => {
  document.title =
    process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS | Events";

  const dispatch = useDispatch();
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 15;

  const EventLogList = useSelector(
    (state) => state.TopologyLogsData?.eventLogList
  );

  useEffect(() => {
    dispatch(getEventLogData({ page: currentPage, size: itemsPerPage }));
  }, [dispatch, currentPage]);

  const showDetails = (item) => {
    setSelectedDetails(item);
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);
    setSelectedDetails(null);
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= EventLogList?.totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <Container fluid>
      <Row>
        <Col lg={12} style={{ paddingTop: "50px" }}>
          <Card>
            <div style={{ padding: "10px" }}>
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
                  {EventLogList?.logs?.length > 0 ? (
                    EventLogList?.logs.map((item, index) => (
                      <tr key={index}>
                        <td>{item.deviceId}</td>
                        <td>{item.alarmType || item.eventType}</td>
                        <td>
                          {new Date(
                            item.eventTime || item.createdDate
                          ).toLocaleString()}
                        </td>
                        <td>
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
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center p-5">
                        No logs found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="d-flex justify-content-end mt-3">
                <div className="pagination-wrap hstack gap-2">
                  <button
                    className="page-item pagination-next"
                    disabled={!EventLogList?.hasPrevious}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Previous
                  </button>
                  <span>
                    Page {EventLogList?.currentPage + 1} of{" "}
                    {EventLogList?.totalPages}
                  </span>
                  <button
                    className="page-item pagination-next"
                    disabled={!EventLogList?.hasNext}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>

              {/* Details Popup */}
              {selectedDetails && (
                <CommonModal
                  isOpen={popupVisible}
                  toggle={closePopup}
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
