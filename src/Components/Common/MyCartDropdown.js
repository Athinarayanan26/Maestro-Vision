import React, { useEffect, useState, useMemo } from "react";
import {
  Col,
  Dropdown,
  DropdownMenu,
  DropdownToggle,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SimpleBar from "simplebar-react";
import { getEventLogData } from "../../store/TopologyLogs/action";
import ROUTES from "../../Routes/routePaths";

const MyCartDropdown = () => {
  const dispatch = useDispatch();
  const [isCartDropdown, setIsCartDropdown] = useState(false);

  const eventLogList = useSelector(
    (state) => state.TopologyLogsData.eventLogList
  );

  const EventLogList = useMemo(() => {
    return eventLogList.logs?.slice(0, 5) || [];
  }, [eventLogList]);

  useEffect(() => {
    dispatch(
      getEventLogData({
        page: 0,
        size: 15,
      })
    );
  }, [dispatch]);

  const toggleCartDropdown = () => {
    dispatch(
      getEventLogData({
        page: 0,
        size: 15,
      })
    );

    setIsCartDropdown((prev) => !prev);
  };

  return (
    <Dropdown
      isOpen={isCartDropdown}
      toggle={toggleCartDropdown}
      className="topbar-head-dropdown ms-1 header-item"
    >
      <DropdownToggle
        tag="button"
        className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
        id="listofevents43"
      >
        <i className="bx bx-calendar fs-22"></i>
        <span className="position-absolute cartitem-badge topbar-badge fs-10 translate-middle badge rounded-pill bg-info">
          {EventLogList.length}
          <span className="visually-hidden">unread messages</span>
        </span>
      </DropdownToggle>

      <UncontrolledTooltip placement="bottom" target="listofevents43">
        Events
      </UncontrolledTooltip>

      <DropdownMenu
        className="dropdown-menu-xl dropdown-menu-end p-0 dropdown-menu-cart"
        aria-labelledby="page-header-cart-dropdown"
      >
        <div className="p-3 border-top-0 border-start-0 border-end-0 border-dashed border">
          <Row className="align-items-center">
            <Col>
              <h6 className="m-0 fs-16 fw-semibold">Latest Events</h6>
            </Col>
            <div
              className="col-auto"
              style={{ cursor: "pointer" }}
              onClick={toggleCartDropdown}
            >
              <span className="badge badge-soft-info fs-13">Close</span>
            </div>
            <div className="col-auto">
              <span className="badge badge-soft-warning fs-13">
                {EventLogList.length} LOGS
              </span>
            </div>
          </Row>
        </div>

        <SimpleBar style={{ maxHeight: "300px" }}>
          <div className="p-2">
            {EventLogList.length > 0 ? (
              EventLogList.map((item) => (
                <div
                  className="d-block dropdown-item text-wrap dropdown-item-cart px-3 py-2"
                  key={item.id || item.createdDate}
                >
                  <div className="d-flex align-items-center">
                    <div className="flex-1">
                      <h6 className="mt-0 mb-1 fs-12">
                        <Link to="#" className="text-reset">
                          {item.eventType}
                          {item.deviceId && <> / {item.deviceId}</>}
                        </Link>
                      </h6>
                      {item.description &&
                        item.description.trim().toLowerCase() !== "null" && (
                          <p className="mb-0 fs-12 text-muted">
                            <b>Desc:</b> <span>{item.description}</span>
                          </p>
                        )}
                    </div>
                    <div className="px-2">
                      <h6 className="m-0 fw-normal fs-10">
                        <b>{item.eventTime}</b>
                      </h6>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted py-2 mb-0">
                No alarm data available.
              </p>
            )}
          </div>
        </SimpleBar>

        <div className="p-3 border-bottom-0 border-start-0 border-end-0 border-dashed border">
          <Link
            to={ROUTES.EVENTS}
            className="btn btn-success text-center w-100"
            onClick={toggleCartDropdown}
          >
            View All Events
          </Link>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
};

export default MyCartDropdown;
