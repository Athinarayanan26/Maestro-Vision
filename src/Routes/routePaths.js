const ROUTES = {
  DASHBOARD: "/dashboard",
  TOPOLOGY: "/topology",
  INDEX: "/index",
  DEVICES: "/devices",
  PACKETBROKER: "/routing/packetproker",
  INTERFACE: "/routing/interface",
  USER: "/user",
  XCONNECT: "/layer/xconnect",
  EVENTS: "/events",
  DEVICE_DETAIL: "/device/:id/:osVersion",
  DEVICE_ELAG: "/device/:id/:osVersion/network/elag",
  LOGS: "/logs",
  ALARMS: "/alarms",
  ALL_ALARMS: "/All_alarms",
  PROFILE: "/profile",

  // Auth
  LOGIN: "/login",
  FORGOT_PASSWORD: "/forgot-password",
  REGISTER: "/register",
  LOGOUT: "/logout",
  AUTH_SIGNIN_BASIC: "/auth-signin-basic",

  // Redirects
  HOME: "/",
  CATCH_ALL: "*",
};

export default ROUTES;
