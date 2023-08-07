import React, { useRef, useState, useEffect } from "react";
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
import moment from 'moment';
import { useParams } from "react-router-dom";

//SimpleBar
import SimpleBar from "simplebar-react";
import { getAlarmsData, getsyslogData } from "../../store/TopologyLogs/action";
import { TbHttpDelete } from "react-icons/tb";
import { FcDeleteDatabase } from "react-icons/fc";
import { TfiReload } from "react-icons/tfi";
import { getUserData } from "../../store/user/action"
import axios from "axios";
const NotificationDropdown = () => {
  const dispatch = useDispatch();
  const cardItemTotal = useRef(null);
  const deviceId = useParams().id;
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [firstTwoLetters, setFirstTwoLetters] = useState('');
  const [isCartDropdown, setIsCartDropdown] = useState(false);
  const [latestFiveLogs, setLatestFiveLogs] = useState([]);
  const filterLogs = () => {
    if (!SysLogData || !Array.isArray(SysLogData)) {
      setFilteredLogs([]);
      return;
    } else {
      const filtered = SysLogData.filter((log) => {
        const logString = `${log.name}`.toLowerCase();
        const query = searchQuery.toLowerCase();
        return logString.includes(query);
      });
      setFilteredLogs(filtered);
    }
  };
  useEffect(() => {
    fetchData();
  }, [searchQuery]);
  const SysLogData = filteredLogs;
  const fetchData = () => {
    const url = "http://localhost:8081/alarm/events";
    const requestBody = {
      pageNo: currentPage,
      pageSize: 10,
    };

    axios
      .post(url, requestBody)
      .then((response) => {
        setFilteredLogs(response?.content);

        const sortedLogs = response?.content.sort(
          (a, b) => new Date(b.lastEvent) - new Date(a.lastEvent)
        );

        const latestFive = sortedLogs.slice(0, 5);

        setLatestFiveLogs(latestFive);

        setTotalCount(response?.totalSize);
      })
      .catch((error) => {
        console.error("Error fetching rules:", error);
      });
  };


  useEffect(() => {
    dispatch(getUserData());
  }, [dispatch]);

  const toggleCartDropdown = () => {
    setIsCartDropdown(!isCartDropdown);
  };

  const removeItem = (ele) => {
    var price = ele
      .closest(".dropdown-item-cart")
      .querySelector(".cart-item-price").innerHTML;
    var subTotal = cardItemTotal.current.innerHTML;
    cardItemTotal.current.innerHTML = subTotal - price;

    ele.closest(".dropdown-item-cart").remove();
    const element = document.querySelectorAll(".dropdown-item-cart").length;
    const ecart = document.getElementById("empty-cart");

    if (element === 0) {
      ecart.style.display = "block";
    } else {
      ecart.style.display = "none";
    }

  };
  const currentLogs = filteredLogs?.filter((log) => log.currentStatus.toLowerCase() === "on");
  return (
    <React.Fragment>
      <Dropdown
        isOpen={isCartDropdown}
        toggle={toggleCartDropdown}
        className="topbar-head-dropdown ms-1 header-item"
      >
        <DropdownToggle
          type="button"
          tag="button"
          className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
          id="listofalarms43"
        >
          <i className="bx bx-bell fs-22"></i>
          <span className="position-absolute cartitem-badge topbar-badge fs-10 translate-middle badge rounded-pill bg-info">
            {currentLogs?.length}
            <span className="visually-hidden">unread Alarms</span>
          </span>
        </DropdownToggle>
        <UncontrolledTooltip placement="bottom" target="listofalarms43">
          Alarms
        </UncontrolledTooltip>
        <DropdownMenu
          className="dropdown-menu-xl dropdown-menu-end p-0 dropdown-menu-cart"
          aria-labelledby="page-header-cart-dropdown"
        >
          <div className="p-3 border-top-0 border-start-0 border-end-0 border-dashed border">
            <Row className="align-items-center">
              <Col>
                <h6 className="m-0 fs-16 fw-semibold"> Latest Alarms</h6>
              </Col>
              <div className="col-auto">
                <span className="badge badge-soft-warning fs-13">
                  <span className="cartitem-badge"> {currentLogs?.length} </span> Active Alarms
                </span>
              </div>
            </Row>
          </div>
          <SimpleBar style={{ maxHeight: "300px" }}>
            <div className="p-2">
              {Array.isArray(latestFiveLogs) && latestFiveLogs.length > 0 ? (
                latestFiveLogs.map((item, index) => (
                  <div
                    className="d-block dropdown-item text-wrap dropdown-item-cart px-3 py-2"
                    key={index}
                  >
                    <div className="d-flex align-items-center">
                      <div className="flex-1">
                        <h6 className="mt-0 mb-1 fs-12">
                          <Link className="text-reset">

                            {item.deviceId && <>  {item.deviceId}</>} {" "}
                          </Link>
                          <span
                            className={`badge ${item.name.toLowerCase() === "on" ? "bg-success" : "bg-primary"}`}
                          >
                            {item.name}
                          </span>
                        </h6>
                        {item.message !== " null" && (
                          <p className="mb-0 fs-12 text-muted">
                            <b>Desc:</b> <span>{item.alaramDesc}</span>
                          </p>
                        )}
                      </div>
                      <div className="px-2">
                        <h6 className="m-0 fw-normal fs-10">
                          <b>firstEvent</b>
                          <span className="cart-item-price">
                            <b>{item.firstEvent ? moment(item.firstEvent).format("YYYY-MM-DD HH:mm:ss") : "N/A"}</b>
                          </span>
                        </h6>
                        <h6 className="m-0 fw-normal fs-10">
                          <b>LastEvent</b>
                          <span className="cart-item-price">
                            <b>{item.lastEvent ? moment(item.lastEvent).format("YYYY-MM-DD HH:mm:ss") : "N/A"}</b>
                          </span>
                        </h6>
                      </div>
                      <div className="ps-2">
                        <button
                          type="button"
                          className="btn btn-icon btn-sm btn-ghost-secondary remove-item-btn"
                          onClick={(e) => {
                            removeItem(e.target);
                          }}
                        >
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No alarm data available.</p>
              )}
            </div>
          </SimpleBar>
          <div
            className="p-3 border-bottom-0 border-start-0 border-end-0 border-dashed border"
            id="checkout-elem"
          >
            <Link
              to="/All_alarms"
              className="btn btn-success text-center w-100"
            >
              View All Alarms
            </Link>
          </div>
        </DropdownMenu>
      </Dropdown>
    </React.Fragment>
  );
};

export default NotificationDropdown;
