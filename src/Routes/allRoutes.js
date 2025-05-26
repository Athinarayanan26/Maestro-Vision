import { Navigate } from "react-router-dom";
import Invenory from "../pages/DashboardInventory";
import PacketBroker from "../pages/Routing/PacketProker";
import Interface from "../pages/Routing/Interface";
import User from "../pages/User";
import XConnect from "../pages/Layer/XConnect";
import DeviceManagement from "../pages/DeviceManagement";
import BasicSignIn from "../pages/AuthenticationInner/Login/BasicSignIn";
import Topology from "../pages/DashboardTopology";
import Login from "../pages/Authentication/Login";
import ForgetPasswordPage from "../pages/Authentication/ForgetPassword";
import Logout from "../pages/Authentication/Logout";
import Register from "../pages/Authentication/Register";
import ElagIndex from "../pages/DeviceManagement/Pro/Interfaces/Elag/Elagindex";
import UserProfile from "../pages/Authentication/user-profile";
import TopologyLogs from "../pages/DashboardTopology/TopologyLogs";
import SyslogyLogs_alarms from "../pages/DeviceManagement/syslogs_alarms";
import SyslogyLogs_logs from "../pages/DeviceManagement/syslog_logs";
import SyslogyLogs_alarms_notification from "../pages/DeviceManagement/Syslog_alarms_notification";
import PacketBrokerNewDesign from "../pages/Routing/PacketBrokerNewDesign/PacketBrokerIndex";
import ROUTES from "./routePaths";

const authProtectedRoutes = [
  { path: ROUTES.DASHBOARD, component: <PacketBrokerNewDesign /> },
  { path: ROUTES.TOPOLOGY, component: <Topology /> },
  { path: ROUTES.INDEX, exact: true, component: <Invenory /> },
  { path: ROUTES.DEVICES, exact: true, component: <Invenory /> },
  { path: ROUTES.PACKETBROKER, component: <PacketBroker /> },
  { path: ROUTES.INTERFACE, component: <Interface /> },
  { path: ROUTES.USER, component: <User /> },
  { path: ROUTES.XCONNECT, component: <XConnect /> },
  {
    path: ROUTES.EVENTS,
    component: <TopologyLogs />,
    roles: ["ROLE_ADMIN"], // Only these roles can access
  },
  { path: ROUTES.DEVICE_DETAIL, component: <DeviceManagement /> },
  { path: ROUTES.DEVICE_ELAG, component: <ElagIndex /> },
  { path: ROUTES.LOGS, component: <SyslogyLogs_logs /> },
  { path: ROUTES.ALARMS, component: <SyslogyLogs_alarms /> },
  { path: ROUTES.ALL_ALARMS, component: <SyslogyLogs_alarms_notification /> },
  { path: ROUTES.PROFILE, component: <UserProfile /> },
  {
    path: ROUTES.HOME,
    exact: true,
    component: <Navigate to={ROUTES.DASHBOARD} />,
  },
  { path: ROUTES.CATCH_ALL, component: <Navigate to={ROUTES.DASHBOARD} /> },
];

const publicRoutes = [
  { path: ROUTES.LOGOUT, component: <Logout /> },
  { path: ROUTES.LOGIN, component: <Login /> },
  { path: ROUTES.FORGOT_PASSWORD, component: <ForgetPasswordPage /> },
  { path: ROUTES.REGISTER, component: <Register /> },
  { path: ROUTES.AUTH_SIGNIN_BASIC, component: <BasicSignIn /> },
];

export { authProtectedRoutes, publicRoutes };
