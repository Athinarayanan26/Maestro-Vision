import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { Row, Container, Col, Pagination } from "react-bootstrap";
import { AiOutlineClear } from "react-icons/ai";
import { FcDeleteDatabase } from "react-icons/fc";
import { TfiReload } from "react-icons/tfi";
import axios from "axios";
import { isEmpty } from "lodash";
import Loader from "../../Components/Common/Loader";
import {
  deletealldevicesalarmsevents,
  postalarmeventdata,
  postlatestalarmeventdata,
} from "../../store/TopologyLogs/action";
import { ALARM_EVENTS_URL } from "../../helpers/url_helper";
import { ALARM_TABLE_HEADER } from "../../common/locale";
import { Card, CardBody, UncontrolledTooltip } from "reactstrap";

const pageSize = 10;
const pagesAroundCurrent = 6;

const SyslogsAlarmsNotification = () => {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalSize, setTotalSize] = useState(0);

  const sessionUser = useMemo(
    () => JSON.parse(sessionStorage.getItem("authUser")),
    []
  );
  const isAdmin = sessionUser?.roles.includes("ROLE_ADMIN");

  const { alarmEventEntityList, alarmTotalSize } = useSelector(
    (state) => ({
      alarmEventEntityList:
        state.TopologyLogsData.postalarmsdata?.alarmEventEntityList || [],
      alarmTotalSize: state.TopologyLogsData.postalarmsdata?.totalSize || 0,
    }),
    shallowEqual
  );

  const fetchAlarmEventData = useCallback(() => {
    setLoading(true);
    Promise.all([
      dispatch(
        postalarmeventdata({
          pageNo: currentPage,
          pageSize,
          isLatest: false,
          ...(searchQuery && { keyword: searchQuery }),
        })
      ),
      dispatch(
        postlatestalarmeventdata({
          pageNo: currentPage,
          pageSize,
          isLatest: true,
        })
      ),
    ]).finally(() => setLoading(false));
  }, [dispatch, currentPage, searchQuery]);

  useEffect(() => {
    fetchAlarmEventData();
  }, [fetchAlarmEventData]);

  useEffect(() => {
    setTotalSize(alarmTotalSize);
  }, [alarmTotalSize]);

  const totalPages = Math.ceil(totalSize / pageSize);
  const startPage = Math.max(currentPage - pagesAroundCurrent, 1);
  const endPage = Math.min(currentPage + pagesAroundCurrent, totalPages);

  const handlePagination = (pageNumber) => {
    if (pageNumber === "first") setCurrentPage(1);
    else if (pageNumber === "last") setCurrentPage(totalPages);
    else setCurrentPage(pageNumber);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSearchClear = () => setSearchQuery("");

  const handleDeleteAlarm = (deviceId, name) => {
    axios
      .delete(ALARM_EVENTS_URL, { data: { deviceId, name } })
      .then(fetchAlarmEventData)
      .catch((err) => {
        console.error("DELETE alarm failed", err);
        fetchAlarmEventData();
      });
  };

  const handleDeleteAllAlarms = () => {
    dispatch(deletealldevicesalarmsevents());
    setTimeout(() => fetchAlarmEventData(), 8000);
  };

  return (
    <Container fluid className="mt-5">
      <div className="d-flex justify-content-between align-items-center">
        {/* Search Box */}
        <div className="search-box position-relative">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Keyword"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <i className="ri-search-line search-icon" />
          {searchQuery && (
            <AiOutlineClear
              className="position-absolute"
              style={{
                cursor: "pointer",
                top: "50%",
                right: "10px",
                transform: "translateY(-50%)",
                color: "gray",
              }}
              onClick={handleSearchClear}
            />
          )}
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-2">
          <button
            id="refresh-alarms"
            className="btn btn-sm btn-success"
            onClick={fetchAlarmEventData}
          >
            <TfiReload />
          </button>
          <UncontrolledTooltip target="refresh-alarms">
            Refresh Alarms Data
          </UncontrolledTooltip>

          {isAdmin && (
            <>
              <button
                id="delete-alarms"
                className="btn btn-sm btn-danger"
                onClick={handleDeleteAllAlarms}
              >
                <FcDeleteDatabase size={20} />
              </button>
              <UncontrolledTooltip target="delete-alarms">
                Delete All Alarms
              </UncontrolledTooltip>
            </>
          )}
        </div>
      </div>
      <Row>
        <Col lg={12} className="mt-4">
          <Card>
            <CardBody>
              {/* Table */}
              <div className="table-responsive table-card  ">
                <table className="table table-bordered" id="syslogtable">
                  <thead align="center" className="table-light">
                    <tr>
                      {ALARM_TABLE_HEADER.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td
                          colSpan={
                            ALARM_TABLE_HEADER.length + (isAdmin ? 1 : 0)
                          }
                        >
                          <Loader />
                        </td>
                      </tr>
                    ) : (
                      alarmEventEntityList.map((log, index) => (
                        <tr key={`${log.deviceId}-${log.name}`}>
                          <td align="center">{index + 1}</td>
                          <td align="center">{log?.name}</td>
                          <td align="center">{log?.deviceId}</td>
                          <td align="center">
                            <span
                              className={`badge ${
                                log?.currentStatus?.toLowerCase() === "on"
                                  ? "bg-success"
                                  : "bg-danger"
                              }`}
                            >
                              {log?.currentStatus}
                            </span>
                          </td>
                          <td align="center">
                            <span
                              className={`badge ${
                                log?.severity?.toLowerCase() === "warning"
                                  ? "bg-warning"
                                  : "bg-success"
                              }`}
                            >
                              {log?.severity}
                            </span>
                          </td>
                          <td align="center">{log?.firstEvent}</td>
                          <td align="center">{log?.lastEvent}</td>
                          <td align="center">{log?.value}</td>
                          {isAdmin && (
                            <td className="text-center">
                              <button
                                id={`delete-${index}`}
                                className="btn btn-sm btn-danger"
                                onClick={() =>
                                  handleDeleteAlarm(log?.deviceId, log?.name)
                                }
                              >
                                Del
                              </button>
                              <UncontrolledTooltip target={`delete-${index}`}>
                                Delete this alarm
                              </UncontrolledTooltip>
                            </td>
                          )}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-end">
                <Pagination>
                  <Pagination.First onClick={() => handlePagination("first")} />
                  <Pagination.Prev
                    onClick={() => handlePagination(currentPage - 1)}
                    disabled={currentPage === 1}
                  />
                  {Array.from({ length: endPage - startPage + 1 }).map(
                    (_, idx) => (
                      <Pagination.Item
                        key={startPage + idx}
                        active={currentPage === startPage + idx}
                        onClick={() => handlePagination(startPage + idx)}
                      >
                        {startPage + idx}
                      </Pagination.Item>
                    )
                  )}
                  <Pagination.Next
                    onClick={() => handlePagination(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  />
                  <Pagination.Last onClick={() => handlePagination("last")} />
                </Pagination>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SyslogsAlarmsNotification;
