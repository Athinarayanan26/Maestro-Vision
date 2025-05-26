import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dropdown, DropdownMenu, DropdownToggle, Form } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";

// Assets
import logoSm from "../assets/images/ECI_LOGO-transformed.png";
import logoDark from "../assets/images/ECI_LOGO-transformed.png";
import logoLight from "../assets/images/ECI_LOGO-transformed.png";

// Components
import MyCartDropdown from "../Components/Common/MyCartDropdown";
import FullScreenDropdown from "../Components/Common/FullScreenDropdown";
import NotificationDropdown from "../Components/Common/NotificationDropdown";
import ProfileDropdown from "../Components/Common/ProfileDropdown";
import SettingModel from "../Components/Common/SettingModel";

// Actions & Constants
import { changeSidebarVisibility } from "../store/actions";
import { postlatestalarmeventdata } from "../store/TopologyLogs/action";
import ROUTES from "../Routes/routePaths";
import { useProfile } from "../Components/Hooks/UserHooks";

const Header = ({ onChangeLayoutMode, layoutModeType, headerClass }) => {
  const [search, setSearch] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();

  const sidebarVisibilitytype = useSelector(
    (state) => state.Layout.sidebarVisibilitytype
  );
  const { userProfile } = useProfile();
  console.log("userProfile", userProfile);

  const user = sessionStorage.getItem("authUser");
  const isAdmin = JSON.parse(user)?.roles?.includes("ROLE_ADMIN");

  const toogleSearch = () => setSearch(!search);

  const isDeviceDetailsPage = location.pathname.includes("/device/");
  const deviceId = isDeviceDetailsPage ? location.pathname.split("/")[2] : null;
  const vendorType = isDeviceDetailsPage
    ? location.pathname.split("/")[3]
    : null;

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
    const windowSize = document.documentElement.clientWidth;
    dispatch(changeSidebarVisibility("show"));

    if (windowSize > 767) {
      document.querySelector(".hamburger-icon")?.classList.toggle("open");
    }

    const layout = document.documentElement.getAttribute("data-layout");

    if (layout === "horizontal") {
      document.body.classList.toggle("menu");
    }

    if (
      sidebarVisibilitytype === "show" &&
      (layout === "vertical" || layout === "semibox")
    ) {
      if (windowSize < 1025 && windowSize > 767) {
        document.body.classList.remove("vertical-sidebar-enable");
        const size = document.documentElement.getAttribute("data-sidebar-size");
        document.documentElement.setAttribute(
          "data-sidebar-size",
          size === "sm" ? "" : "sm"
        );
      } else if (windowSize > 1025) {
        document.body.classList.remove("vertical-sidebar-enable");
        const size = document.documentElement.getAttribute("data-sidebar-size");
        document.documentElement.setAttribute(
          "data-sidebar-size",
          size === "lg" ? "sm" : "lg"
        );
      } else if (windowSize <= 767) {
        document.body.classList.add("vertical-sidebar-enable");
        document.documentElement.setAttribute("data-sidebar-size", "lg");
      }
    }

    if (layout === "twocolumn") {
      document.body.classList.toggle("twocolumn-panel");
    }
  };

  const isActive = (route) => location.pathname === route;

  const activeStyle = { color: "#2f55d4" };

  return (
    <header id="page-topbar" className={headerClass}>
      <div className="layout-width">
        <div className="navbar-header">
          <div className="d-flex">
            {/* Brand Logo */}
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

            {/* Menu */}
            <div className="app-menu navbar-menu" style={{ marginTop: "10px" }}>
              <div id="scrollbar">
                <div className="container-fluid">
                  <ul className="navbar-nav" id="navbar-nav">
                    <li className="menu-title">
                      <span data-key="t-menu">Menu</span>
                    </li>
                    <li className="nav-item">
                      <Link
                        className={`nav-link menu-link ${
                          isActive(ROUTES.DASHBOARD) ? "active" : ""
                        }`}
                        to={ROUTES.DASHBOARD}
                        style={isActive(ROUTES.DASHBOARD) ? activeStyle : {}}
                      >
                        <i className="ri-pie-chart-2-fill" />
                        <span data-key="t-apps">Dashboard</span>
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className={`nav-link menu-link ${
                          isActive(ROUTES.TOPOLOGY) ? "active" : ""
                        }`}
                        to={ROUTES.TOPOLOGY}
                        style={isActive(ROUTES.TOPOLOGY) ? activeStyle : {}}
                      >
                        <i className="ri-flow-chart" />
                        <span data-key="t-apps">Topology</span>
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className={`nav-link menu-link ${
                          isActive(ROUTES.DEVICES) ? "active" : ""
                        }`}
                        to={ROUTES.DEVICES}
                        style={isActive(ROUTES.DEVICES) ? activeStyle : {}}
                      >
                        <i className="ri-server-fill" />
                        <span data-key="t-apps">Inventory</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Header */}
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
                      />
                      <button className="btn btn-primary" type="submit">
                        <i className="mdi mdi-magnify"></i>
                      </button>
                    </div>
                  </div>
                </Form>
              </DropdownMenu>
            </Dropdown>

            <SettingModel />
            {isAdmin && <MyCartDropdown />}
            <FullScreenDropdown />
            <NotificationDropdown />
            <div style={{ marginLeft: "-10px" }}>
              <ProfileDropdown />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
