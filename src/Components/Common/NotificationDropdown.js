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
//SimpleBar
import SimpleBar from "simplebar-react";
import { getAlarmsData, getsyslogData } from "../../store/TopologyLogs/action";
const NotificationDropdown = () => {
  const dispatch = useDispatch();
  const cardItemTotal = useRef(null);
  const [firstTwoLetters, setFirstTwoLetters] = useState('');
  const [isCartDropdown, setIsCartDropdown] = useState(false);

  useEffect(() => {
    dispatch(getAlarmsData());
    dispatch(getsyslogData());
  }, []);

  const AlarmsLogData = useSelector((state) => {
    const alarmsData = state.TopologyLogsData.getSysLogData;
    const firstFiveLogs = alarmsData?.slice(0, 5);
    return firstFiveLogs;
  });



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
          id="listofevents43"
        >
          <i className="bx bx-bell fs-22"></i>
          <span className="position-absolute cartitem-badge topbar-badge fs-10 translate-middle badge rounded-pill bg-info">
            {AlarmsLogData.length}
            <span className="visually-hidden">unread Alarms</span>
          </span>
        </DropdownToggle>
        <UncontrolledTooltip placement="bottom" target="listofevents43">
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
                  <span className="cartitem-badge"> {AlarmsLogData?.length} </span> Alarms
                </span>
              </div>
            </Row>
          </div>
          <SimpleBar style={{ maxHeight: "300px" }}>
            <div className="p-2">
              {Array.isArray(AlarmsLogData) ? (
                AlarmsLogData.map((item, index) => (
                  <div
                    className="d-block dropdown-item text-wrap dropdown-item-cart px-3 py-2"
                    key={index}
                  >
                    <div className="d-flex align-items-center">
                      <div className="flex-1">
                        <h6 className="mt-0 mb-1 fs-12">
                          <Link className="text-reset">
                            {item.alarmType}
                            {item.sourceip && <>  {item.sourceip}</>}
                          </Link>
                        </h6>
                        {item.message !== " null" && (
                          <p className="mb-0 fs-12 text-muted">
                            <b>Desc:</b> <span>{item.message}</span>
                          </p>
                        )}
                      </div>
                      <div className="px-2">
                        <h6 className="m-0 fw-normal fs-10">
                          <span className="cart-item-price">
                            <b>{moment(item.date).format('hh:mm A')}</b>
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
              to="/alarms"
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
