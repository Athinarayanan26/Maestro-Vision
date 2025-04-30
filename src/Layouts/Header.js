import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dropdown, DropdownMenu, DropdownToggle, Form } from "reactstrap";

import logoSm from "../assets/images/ECI_LOGO-transformed.png";
import logoDark from "../assets/images/ECI_LOGO-transformed.png";
import logoLight from "../assets/images/ECI_LOGO-transformed.png";

//import Components
import MyCartDropdown from "../Components/Common/MyCartDropdown";
import FullScreenDropdown from "../Components/Common/FullScreenDropdown";
import NotificationDropdown from "../Components/Common/NotificationDropdown";
import ProfileDropdown from "../Components/Common/ProfileDropdown";
import SettingModel from "../Components/Common/SettingModel";
import { changeSidebarVisibility } from "../store/actions";
import { useSelector, useDispatch } from "react-redux";
import { postlatestalarmeventdata } from "../store/TopologyLogs/action";
const Header = ({ onChangeLayoutMode, layoutModeType, headerClass }) => {
  const [search, setSearch] = useState(false);
  const location = useLocation();
  const toogleSearch = () => {
    setSearch(!search);
  };

  const dispatch = useDispatch();
  const sidebarVisibilitytype = useSelector(
    (state) => state.Layout.sidebarVisibilitytype
  );
  useEffect(() => {
    dispatch(
      postlatestalarmeventdata({
        pageNo: 1,
        pageSize: 1000,
        isLatest: true,
      })
    );
  }, [dispatch]);
  const toogleMenuBtn = () => {
    var windowSize = document.documentElement.clientWidth;
    dispatch(changeSidebarVisibility("show"));
    if (windowSize > 767)
      document.querySelector(".hamburger-icon").classList.toggle("open");
    //For collapse horizontal menu
    if (document.documentElement.getAttribute("data-layout") === "horizontal") {
      document.body.classList.contains("menu")
        ? document.body.classList.remove("menu")
        : document.body.classList.add("menu");
    }
    //For collapse vertical and semibox menu
    if (
      sidebarVisibilitytype === "show" &&
      (document.documentElement.getAttribute("data-layout") === "vertical" ||
        document.documentElement.getAttribute("data-layout") === "semibox")
    ) {
      if (windowSize < 1025 && windowSize > 767) {
        document.body.classList.remove("vertical-sidebar-enable");
        document.documentElement.getAttribute("data-sidebar-size") === "sm"
          ? document.documentElement.setAttribute("data-sidebar-size", "")
          : document.documentElement.setAttribute("data-sidebar-size", "sm");
      } else if (windowSize > 1025) {
        document.body.classList.remove("vertical-sidebar-enable");
        document.documentElement.getAttribute("data-sidebar-size") === "lg"
          ? document.documentElement.setAttribute("data-sidebar-size", "sm")
          : document.documentElement.setAttribute("data-sidebar-size", "lg");
      } else if (windowSize <= 767) {
        document.body.classList.add("vertical-sidebar-enable");
        document.documentElement.setAttribute("data-sidebar-size", "lg");
      }
    }
    //Two column menu
    if (document.documentElement.getAttribute("data-layout") === "twocolumn") {
      document.body.classList.contains("twocolumn-panel")
        ? document.body.classList.remove("twocolumn-panel")
        : document.body.classList.add("twocolumn-panel");
    }
  };

  const isDeviceDetailsPage = location.pathname.includes("/device/");
  const deviceId = isDeviceDetailsPage ? location.pathname.split("/")[2] : null;
  const vendorType = isDeviceDetailsPage
    ? location.pathname.split("/")[3]
    : null;

  return (
    <React.Fragment>
      <header id="page-topbar" className={headerClass}>
        <div className="layout-width">
          <div className="navbar-header">
            <div className="d-flex">
              <div className="navbar-brand-box horizontal-logo">
                <Link to="/" className="logo logo-dark">
                  <span className="logo-sm">
                    <img src={logoSm} alt="" height="22" />
                  </span>
                  <span className="logo-lg">
                    <img src={logoDark} alt="" height="70" />
                  </span>
                </Link>

                <Link to="/" className="logo logo-light">
                  <span className="logo-sm">
                    <img src={logoSm} alt="" height="22" />
                  </span>
                  <span className="logo-lg">
                    <img src={logoLight} alt="" height="50" />
                  </span>
                </Link>
              </div>

              {/* Menu part */}
              <div
                className="app-menu navbar-menu"
                style={{
                  width: "auto !important",
                  position: "relative !important",
                  marginTop: "10px",
                }}
              >
                <div id="scrollbar">
                  <div className="container-fluid">
                    <div id="two-column-menu"></div>
                    <ul className="navbar-nav" id="navbar-nav">
                      <li className="menu-title">
                        <span data-key="t-menu">Menu</span>
                      </li>
                      <li className="nav-item">
                        <Link
                          className={`nav-link menu-link ${
                            location.pathname === "/dashboard" ? "active" : ""
                          }`}
                          to="/dashboard"
                          style={
                            location.pathname === "/dashboard"
                              ? { color: "#your-active-color" }
                              : {}
                          }
                        >
                          <i
                            className="ri-pie-chart-2-fill"
                            style={
                              location.pathname === "/dashboard"
                                ? { color: "#your-active-color" }
                                : {}
                            }
                          ></i>
                          <span
                            data-key="t-apps"
                            style={
                              location.pathname === "/dashboard"
                                ? { color: "#your-active-color" }
                                : {}
                            }
                          >
                            Dashboard
                          </span>
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link
                          className={`nav-link menu-link ${
                            location.pathname === "/topology" ? "active" : ""
                          }`}
                          to="/topology"
                          style={
                            location.pathname === "/topology"
                              ? { color: "#your-active-color" }
                              : {}
                          }
                        >
                          <i
                            className="ri-flow-chart"
                            style={
                              location.pathname === "/topology"
                                ? { color: "#your-active-color" }
                                : {}
                            }
                          ></i>
                          <span
                            data-key="t-apps"
                            style={
                              location.pathname === "/topology"
                                ? { color: "#your-active-color" }
                                : {}
                            }
                          >
                            Topology
                          </span>
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link
                          className={`nav-link menu-link ${
                            location.pathname === "/devices" ? "active" : ""
                          }`}
                          to="/devices"
                          style={
                            location.pathname === "/devices"
                              ? { color: "#your-active-color" }
                              : {}
                          }
                        >
                          <i
                            className="ri-server-fill"
                            style={
                              location.pathname === "/devices"
                                ? { color: "#your-active-color" }
                                : {}
                            }
                          ></i>
                          <span
                            data-key="t-apps"
                            style={
                              location.pathname === "/devices"
                                ? { color: "#your-active-color" }
                                : {}
                            }
                          >
                            Inventory
                          </span>
                        </Link>
                      </li>
                      {/* <li className="nav-item">
                  <Link 
                    className={`nav-link menu-link ${location.pathname === '/user' ? 'active' : ''}`} 
                    to="/user"
                    style={location.pathname === '/user' ? {color: '#your-active-color'} : {}}
                  >
                    <i className="ri-account-circle-line" style={location.pathname === '/user' ? {color: '#your-active-color'} : {}}></i>
                    <span data-key="t-apps" style={location.pathname === '/user' ? {color: '#your-active-color'} : {}}>Users</span>
                  </Link>
                </li> */}

                      {/* {deviceId && (
                <div className="d-flex align-items-center ms-3">
                   
                  <span className="badge bg-soft-info text-info px-3 py-2 rounded-3 fs-12 fw-medium d-flex align-items-center gap-2">
                  <i className="ri-server-line"></i>
                  {deviceId}
                
                </span>
           
                </div>
              )} */}
                      {/* <li className="nav-item">
                        <Link className="nav-link menu-link" to="/events">
                          <i className="ri-calendar-event-fill"></i>
                          <span data-key="t-apps">Events</span>
                        </Link>
                      </li> */}
                    </ul>
                  </div>
                </div>
              </div>

              {/* <SearchOption /> */}
            </div>

            <div className="d-flex align-items-center">
              <Dropdown
                isOpen={search}
                toggle={toogleSearch}
                className="d-md-none topbar-head-dropdown header-item"
              >
                <DropdownToggle
                  type="button"
                  tag="button"
                  className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
                >
                  <i className="bx bx-search fs-22"></i>
                </DropdownToggle>
                <DropdownMenu className="dropdown-menu-lg dropdown-menu-end p-0">
                  <Form className="p-3">
                    <div className="form-group m-0">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search ..."
                          aria-label="Recipient's username"
                        />
                        <button className="btn btn-primary" type="submit">
                          <i className="mdi mdi-magnify"></i>
                        </button>
                      </div>
                    </div>
                  </Form>
                </DropdownMenu>
              </Dropdown>

              {/* LanguageDropdown */}
              {/* <LanguageDropdown /> */}

              {/* MyCartDropdwon */}
              <SettingModel />
              <MyCartDropdown />

              {/* FullScreenDropdown */}
              <FullScreenDropdown />

              {/* Dark/Light Mode set */}
              {/* <LightDark
                layoutMode={layoutModeType}
                onChangeLayoutMode={onChangeLayoutMode}
              /> */}

              {/* NotificationDropdown */}
              <NotificationDropdown />

              {/* ProfileDropdown */}
              <div style={{ marginLeft: "-10px" }}>
                <ProfileDropdown />
              </div>
            </div>
          </div>
        </div>
      </header>
    </React.Fragment>
  );
};

export default Header;
