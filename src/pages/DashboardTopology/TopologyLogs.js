import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import {
  clearEventLog,
  getEventLogData,
} from "../../store/TopologyLogs/action";
import { Button } from "reactstrap";
import CommonModal from "../../Components/Common/CommonModal";
import Loader from "../../Components/Common/Loader";
import NoDataFound from "../DeviceManagement/Pro/NoData";

const TopologyLogs = () => {
  document.title =
    process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "MV-NMS" : "MV-NMS | Events";

  const dispatch = useDispatch();
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 15;

  const { eventLogList } = useSelector((state) => state.TopologyLogsData);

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

  const handleClear = async () => {
    setLoading(true);
    try {
      await dispatch(clearEventLog());
      setCurrentPage(0);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0) {
      setCurrentPage(newPage);
    }
  };

  return (
    <Container fluid>
      <Row>
        <Col lg={12} style={{ paddingTop: "50px" }}>
          {" "}
          <div className="d-flex justify-content-between p-2">
            <h3>Events ({eventLogList?.totalElements})</h3>
            <Button color="danger" onClick={() => handleClear()}>
              Clear
            </Button>
          </div>
          <Card>
            <div style={{ padding: "10px" }} className="table-responsive">
              <table className="table align-left" id="customerTable">
                <thead>
                  <tr>
                    <th>Device ID</th>
                    <th>Event Type</th>
                    <th>Event Date</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {eventLogList?.logs?.length > 0 ? (
                    eventLogList?.logs.map((item, index) => (
                      <tr key={index}>
                        <td>{item.DeviceId}</td>
                        <td>{item.EventType}</td>
                        <td>{new Date(item.EventTime).toLocaleString()}</td>
                        <td>
                          <p style={{ marginLeft: "20px" }}>
                            {item?.Description}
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
                  ) : loading ? (
                    <tr>
                      <td colSpan="5" className="text-center p-5"></td>
                      <Loader />
                    </tr>
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center p-5">
                        <NoDataFound />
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
                    disabled={!eventLogList?.hasPrevious}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Previous
                  </button>
                  <span>
                    Page {eventLogList?.currentPage + 1} of{" "}
                    {eventLogList?.totalPages ? eventLogList?.totalPages : 1}
                  </span>
                  <button
                    className="page-item pagination-next"
                    disabled={!eventLogList?.hasNext}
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
                  title={selectedDetails.EventType?.replace(/_/g, " ")
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                  size="md"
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
                                <b>{key}:</b>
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
