export const ENVIRONMENT_URL = process.env.REACT_APP_API_URL;
export const DOMAIN = process.env.REACT_APP_IP;
export const PROTOCOL = "http";
export const PORT_8081 = 8081;
export const PORT_8082 = 8082;
//REGISTER
export const POST_FAKE_REGISTER = "/api/auth/signin-nms";

//LOGIN
export const POST_FAKE_LOGIN = "/api/auth/signin-nms"; //api/auth/signin
export const POST_FAKE_JWT_LOGIN = "/api/auth/signin-nms"; //post-jwt-login
export const POST_FAKE_PASSWORD_FORGET = "/auth/forgot-password";
export const POST_FAKE_JWT_PASSWORD_FORGET = "/jwt-forget-pwd";
export const SOCIAL_LOGIN = "/social-login";

//PROFILE
export const POST_EDIT_JWT_PROFILE = "/post-jwt-profile";
export const POST_EDIT_PROFILE = "/user";

// Calendar
export const GET_EVENTS = "/events";
export const GET_CATEGORIES = "/categories";
export const GET_UPCOMMINGEVENT = "/upcommingevents";
export const ADD_NEW_EVENT = "/add/event";
export const UPDATE_EVENT = "/update/event";
export const DELETE_EVENT = "/delete/event";

// Chat
export const GET_DIRECT_CONTACT = "/chat";
export const GET_MESSAGES = "/messages";
export const ADD_MESSAGE = "add/message";
export const GET_CHANNELS = "/channels";
export const DELETE_MESSAGE = "delete/message";

//Mailbox
export const GET_MAIL_DETAILS = "/mail";
export const DELETE_MAIL = "/delete/mail";

// Ecommerce
// Product
export const GET_PRODUCTS = "/apps/product";
export const DELETE_PRODUCT = "/apps/product";
export const ADD_NEW_PRODUCT = "/apps/product";
export const UPDATE_PRODUCT = "/apps/product";

// Orders
export const GET_ORDERS = "/apps/order";
export const ADD_NEW_ORDER = "/apps/order";
export const UPDATE_ORDER = "/apps/order";
export const DELETE_ORDER = "/apps/order";

// Customers
export const GET_CUSTOMERS = "/apps/customer";
export const ADD_NEW_CUSTOMER = "/apps/customer";
export const UPDATE_CUSTOMER = "/apps/customer";
export const DELETE_CUSTOMER = "/apps/customer";

// Sellers
export const GET_SELLERS = "/sellers";

// Project list
export const GET_PROJECT_LIST = "/project/list";

// Task
export const GET_TASK_LIST = "/apps/task";
export const ADD_NEW_TASK = "/apps/task";
export const UPDATE_TASK = "/apps/task";
export const DELETE_TASK = "/apps/task";

// CRM
// Conatct
export const GET_CONTACTS = "/apps/contact";
export const ADD_NEW_CONTACT = "/apps/contact";
export const UPDATE_CONTACT = "/apps/contact";
export const DELETE_CONTACT = "/apps/contact";

// Companies
export const GET_COMPANIES = "/apps/company";
export const ADD_NEW_COMPANIES = "/apps/company";
export const UPDATE_COMPANIES = "/apps/company";
export const DELETE_COMPANIES = "/apps/company";

// Lead
export const GET_LEADS = "/apps/lead";
export const ADD_NEW_LEAD = "/apps/lead";
export const UPDATE_LEAD = "/apps/lead";
export const DELETE_LEAD = "/apps/lead";

// Deals
export const GET_DEALS = "/deals";

// Crypto
export const GET_TRANSACTION_LIST = "/transaction-list";
export const GET_ORDRER_LIST = "/order-list";

// Invoice
export const GET_INVOICES = "/apps/invoice";
export const ADD_NEW_INVOICE = "/apps/invoice";
export const UPDATE_INVOICE = "/apps/invoice";
export const DELETE_INVOICE = "/apps/invoice";

// TicketsList
export const GET_TICKETS_LIST = "/apps/ticket";
export const ADD_NEW_TICKET = "/apps/ticket";
export const UPDATE_TICKET = "/apps/ticket";
export const DELETE_TICKET = "/apps/ticket";

// Dashboard Analytics

// Sessions by Countries
export const GET_ALL_DATA = "/all-data";
export const GET_HALFYEARLY_DATA = "/halfyearly-data";
export const GET_MONTHLY_DATA = "/monthly-data";

// Audiences Metrics
export const GET_ALLAUDIENCESMETRICS_DATA = "/allAudiencesMetrics-data";
export const GET_MONTHLYAUDIENCESMETRICS_DATA = "/monthlyAudiencesMetrics-data";
export const GET_HALFYEARLYAUDIENCESMETRICS_DATA =
  "/halfyearlyAudiencesMetrics-data";
export const GET_YEARLYAUDIENCESMETRICS_DATA = "/yearlyAudiencesMetrics-data";

// Users by Device
export const GET_TODAYDEVICE_DATA = "/todayDevice-data";
export const GET_LASTWEEKDEVICE_DATA = "/lastWeekDevice-data";
export const GET_LASTMONTHDEVICE_DATA = "/lastMonthDevice-data";
export const GET_CURRENTYEARDEVICE_DATA = "/currentYearDevice-data";

// Audiences Sessions by Country
export const GET_TODAYSESSION_DATA = "/todaySession-data";
export const GET_LASTWEEKSESSION_DATA = "/lastWeekSession-data";
export const GET_LASTMONTHSESSION_DATA = "/lastMonthSession-data";
export const GET_CURRENTYEARSESSION_DATA = "/currentYearSession-data";

// Dashboard CRM

// Balance Overview
export const GET_TODAYBALANCE_DATA = "/todayBalance-data";
export const GET_LASTWEEKBALANCE_DATA = "/lastWeekBalance-data";
export const GET_LASTMONTHBALANCE_DATA = "/lastMonthBalance-data";
export const GET_CURRENTYEARBALANCE_DATA = "/currentYearBalance-data";

// Deal type
export const GET_TODAYDEAL_DATA = "/todayDeal-data";
export const GET_WEEKLYDEAL_DATA = "/weeklyDeal-data";
export const GET_MONTHLYDEAL_DATA = "/monthlyDeal-data";
export const GET_YEARLYDEAL_DATA = "/yearlyDeal-data";

// Sales Forecast

export const GET_OCTSALES_DATA = "/octSales-data";
export const GET_NOVSALES_DATA = "/novSales-data";
export const GET_DECSALES_DATA = "/decSales-data";
export const GET_JANSALES_DATA = "/janSales-data";

// Dashboard Ecommerce
// Revenue
export const GET_ALLREVENUE_DATA = "/allRevenue-data";
export const GET_MONTHREVENUE_DATA = "/monthRevenue-data";
export const GET_HALFYEARREVENUE_DATA = "/halfYearRevenue-data";
export const GET_YEARREVENUE_DATA = "/yearRevenue-data";

// Dashboard Crypto
// Portfolio
export const GET_BTCPORTFOLIO_DATA = "/btcPortfolio-data";
export const GET_USDPORTFOLIO_DATA = "/usdPortfolio-data";
export const GET_EUROPORTFOLIO_DATA = "/euroPortfolio-data";

// Market Graph
export const GET_ALLMARKETDATA_DATA = "/allMarket-data";
export const GET_YEARMARKET_DATA = "/yearMarket-data";
export const GET_MONTHMARKET_DATA = "/monthMarket-data";
export const GET_WEEKMARKET_DATA = "/weekMarket-data";
export const GET_HOURMARKET_DATA = "/hourMarket-data";

// Dashboard Crypto
// Project Overview
export const GET_ALLPROJECT_DATA = "/allProject-data";
export const GET_MONTHPROJECT_DATA = "/monthProject-data";
export const GET_HALFYEARPROJECT_DATA = "/halfYearProject-data";
export const GET_YEARPROJECT_DATA = "/yearProject-data";

// Project Status
export const GET_ALLPROJECTSTATUS_DATA = "/allProjectStatus-data";
export const GET_WEEKPROJECTSTATUS_DATA = "/weekProjectStatus-data";
export const GET_MONTHPROJECTSTATUS_DATA = "/monthProjectStatus-data";
export const GET_QUARTERPROJECTSTATUS_DATA = "/quarterProjectStatus-data";

// Dashboard NFT
// Marketplace
export const GET_ALLMARKETPLACE_DATA = "/allMarketplace-data";
export const GET_MONTHMARKETPLACE_DATA = "/monthMarketplace-data";
export const GET_HALFYEARMARKETPLACE_DATA = "/halfYearMarketplace-data";
export const GET_YEARMARKETPLACE_DATA = "/yearMarketplace-data";

// Project
export const ADD_NEW_PROJECT = "/add/project";
export const UPDATE_PROJECT = "/update/project";
export const DELETE_PROJECT = "/delete/project";

// Pages > Team
export const GET_TEAMDATA = "/teamData";
export const DELETE_TEAMDATA = "/delete/teamData";
export const ADD_NEW_TEAMDATA = "/add/teamData";
export const UPDATE_TEAMDATA = "/update/teamData";

// File Manager
// Folder
export const GET_FOLDERS = "/folder";
export const DELETE_FOLDER = "/delete/folder";
export const ADD_NEW_FOLDER = "/add/folder";
export const UPDATE_FOLDER = "/update/folder";

// File
export const GET_FILES = "/file";
export const DELETE_FILE = "/delete/file";
export const ADD_NEW_FILE = "/add/file";
export const UPDATE_FILE = "/update/file";

// Topology

export const GET_TOPOLOGY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/lldp`;

// To do
export const GET_TODOS = "/todo";
export const DELETE_TODO = "/delete/todo";
export const ADD_NEW_TODO = "/add/todo";
export const UPDATE_TODO = "/update/todo";

// To do Project
export const GET_PROJECTS = "/projects";
export const ADD_NEW_TODO_PROJECT = "/add/project";

//JOB APPLICATION
export const GET_APPLICATION_LIST = "/application-list";

//JOB APPLICATION
export const GET_API_KEY = "/api-key";

// Map Operations
export const ADD_MAPS_URL = "/maps/1";
export const GET_DEMO_DATA = "https://jsonplaceholder.typicode.com/users";
export const GET_MAP_CONFIG_DATA = "http://127.0.0.1:8081/map";
export const SET_MAP_CONFIG_DATA = "http://127.0.0.1:8081/map";

// Packet Broker Interfaces List
export const GET_PACKET_BROKER_INTERFACES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/map/list`;
export const SET_PACKET_BROKER_INTERFACES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/coordinates`;

// Map
export const GET_MAP_DATA = "http://172.27.1.106:8090/maps";
export const SET_MAP_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
export const UPDATE_MAP_DATA = "http://172.27.1.106:8090/maps/<map-id>";
export const DELETE_MAP_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
// Rules
export const GET_RULE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule/list`;
export const GET_RULE_DATA_BY_ID = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule/id`;
export const SET_RULE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule`;
export const UPDATE_RULE_DATA = "";
export const DELETE_RULE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule`;
export const MAP_RULE_FILTER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/rule/stats`;
// Port Channel

export const GET_PORTCHANNEL_DATA = "http://172.27.1.106:8090/channelgroup";
export const SET_PORTCHANNEL_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel`;
export const UPDATE_PORTCHANNEL_DATA = "http://172.27.1.106:8090/channelgroup";
export const DELETE_PORTCHANNEL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel`;
export const DELETE_PORTCHANNEL_ALL_MEMBERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel`;
export const DELETE_PORTCHANNEL_PARTICULAR_MEMBERS = "http://172.27.1.106:8090";
// Interface counter
export const GET_INTERFACE_COUNT = "http://172.27.1.106:8090/intfcounter";
// DPBSTAT
export const GET_DPBSTAT = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/dpbstat`;
// TOPOLOGY VIEWER
export const GET_NODES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/nodes`;
export const GET_EDGES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/links`;
//export const GET_DPBSTAT = "http://172.26.1.129:8090/dpbstat";

// Devices List
export const GET_DEVICES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device`;
export const DELETE_DEVICES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device`;
export const UPDATE_DEVICE_SETTING = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device`;
export const GET_DEVICE_INFO_FILTER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/process/info`;
export const GET_SYSTEM_INFO_FILTER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/system/info`;
export const GET_STATS_INFO_FILTER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interface/statistics`;
export const DELETE_STATS_INFO_FILTER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/clear/interface-counters`;
// Interfaces List
export const GET_INTERFACES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/id`;
export const UPDATE_INTERFACES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interfaces/update`;
export const GET_INTERFACE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interfaces`;

//Register Device
export const REGISTER_DEVICE_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/register`;
// X-Connect Interfaces List
export const GET_X_CONNECT_INTERFACES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/operation/coordinates/deviceId`;
export const SET_X_CONNECT_INTERFACES_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/operation/coordinates`;
// X-Connect X-Connect List
export const GET_X_CONNECT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/operation/xconnect/deviceId`;
export const SET_X_CONNECT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/operation/xconnect`;
export const DELETE_X_CONNECT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/operation/xconnect`;

// User
export const GET_USER_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user`;
export const GET_USER_DATA_BY_ID = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user`;
export const SET_USER_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/api/auth/signup-nms`;
export const PUT_USER_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user`;
export const DELETE_USER_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user`;
export const ADD_USER_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/api/auth/signup-nms`;
export const CHANGE_PASSWORD = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user`;
//Events

export const GET_ALARM_EVENTS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;

export const DELETE_ALARM_EVENTS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;
//Alarms

export const GET_ALARMS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/alarms`;

//Syslog Data
export const GET_SYSLOG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarms`;

//Dashboard
export const GET_DASHBOARD_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/dashboard`;

//Optical Monitor List
export const GET_OPTICAL_MONITOR_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/optical-monitoring/info`;

//Device  Historical Info
export const SET_DEVICE_HISTORICAL_INFO = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/custom/graph`;

//Get Custum Graph List
export const GET_DEVICE_CUSTOM_GRAPH_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/custom/graph/list`;

//Add OID for Graph
export const CREAT_CUSTUM_OID_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/custom/oid`;

//Get OID list
export const GET_OID_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/custom/oid/list`;

export const DELETE_OID_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/custom/oid`;
//Device Polling Interval
export const SET_DEVICE_POLLING_INTERVAL = `${PROTOCOL}://${DOMAIN}:${PORT_8082}/scheduler/device/start?expression=`;

//Device Process Interval
export const SET_DEVICE_PROCESS_INTERVAL = `${PROTOCOL}://${DOMAIN}:${PORT_8082}/scheduler/process/start?expression=`;

//Device Polling
export const SET_DEVICE_POLLING = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/polling`;

//Device Polling
export const GET_DEVICE_POLLING = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/polling/list`;

//Device Credentials
export const GET_DEVICE_CREDENTIALS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/info`;

//Verify License key

//export const VERIFY_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/license`;
//Verify License key
export const GET_LICENSE_LIST_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/license-list`;
export const VERIFY_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/validate-license`;
export const SET_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/config-license`;
export const DELETE_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/license`;
export const DELETE_ADDONLICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/license-addon`;
export const PUT_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/config-license`;
export const DEL_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/config-license`;
export const ADDON_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/license-addon`;
export const DEL_ADDON_LICENSE_KEY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/license-addon`;

// Reboot Device

export const REBOOT_DEVICE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/reboot`;

//Ocnos LDB Instance

export const OCNOS_LDP_INSTANCE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/ldp/instance`;

//Ocnos LDB Interface

export const OCNOS_LDP_INTERFACE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/ldp/interface`;

//SERVR DEVICE MGMT IP FOR SYSLOG
export const SYSLOG_MGMT_IP = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/syslog_server`;

export const DEVICE_ALARMS_EVENT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;

export const GET_DEVICE_ALARMS_EVENT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;

export const DELETE_ALL_DEVICE_ALARMS_EVENT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarms`;

export const DELETE_PARTICULAR_ALARMS_EVENT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;

export const DELETE_PARTICULAR_DEVICE_ALL_DEVICE_ALARMS_EVENT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;

export const POST_DEVICE_ALARMS_EVENT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarm/events`;

export const POST_DEVICE_LOGS_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/alarms`;

export const OCNOS_ISIS_DELETE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/delete`;

export const OCNOS_ISIS_UPDATE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/update`;

export const OCNOS_ISIS_POST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/post`;

export const OCNOS_ISIS_GET_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/ocnos/isis/list`;
// CLI USER MANAGEMENT

export const GET_CLI_USER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user`;
export const GET_CLI_USER_BY_ID = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user/deviceId`;
export const UPDATE_CLI_USER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user/create`;
export const ADD_CLI_USER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user/create`;
export const DELETE_CLI_USER = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/user/delete`;

// SNMP Community
export const DELETE_SNMP_COMM_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-community`;
export const CREATE_SNMP_COMM_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-community`;
export const GET_SNMP_COMM_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-community-list`;

// SNMP TRAP GET_SNMP_TRAP_URL
export const GET_SNMP_TRAP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-trap-list`;
export const PUT_SNMP_TRAP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-trap`;
export const DELETE_SNMP_TRAP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-trap`;
export const CREATE_SNMP_TRAP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/snmp-trap`;

// Image management
export const GET_IMAGE_VERSION = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/image-list`;
export const SET_IMAGE_VERSION = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/image`;
export const SET_IMAGE_UPGRADE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/upgrade`;

// ROUTE IP
export const GET_ROUTE_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/route-list`;
export const PUT_ROUTE_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/route-list`;
export const DELETE_ROUTE_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/route`;
export const CREATE_ROUTE_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/route`;

// MGMT IP
export const GET_MGMT_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/device-polling`;
export const PUT_MGMT_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/mgmt-ip`;
export const DELETE_MGMT_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/mgmt-ip`;
export const CREATE_MGMT_IP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/set-mgmt-ip`;

export const GET_MAP_DATAS_BY_DEVICEID = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/map/list`;

// ***************************************************
// ******* Advanced Packet Broker *****************
// ***************************************************

// Overview
export const PRO_GET_DEVICE_LIST_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/list`;
export const PRO_GET_SYSTEM_INFO_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/info`;
export const PRO_GET_SFLOW_CONFIG_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/config`;
export const PRO_GET_SFLOW_STAT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/stat`;
export const PRO_UPDATE_SFLOW_STAT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/updatestat`;
export const PRO_GET_NETFLOW_CONFIG_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/config`;
export const PRO_GET_NETFLOW_STAT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/stat`;
export const PRO_GET_INTERFACE_CONFIG_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/config`;
export const PRO_SET_INTERFACE_CONFIG_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/setConfig`;
export const PRO_GET_INTERFACE_STAT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/stat`;
export const PRO_GET_INTERFACE_STATUS_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/status`;
export const PRO_GET_INTERFACE_PHY_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/phy`;

//SNMP
export const SNMP_GET_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/conf`;
export const SNMP_GET_INFORMS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/informs`;
export const SNMP_GET_USERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/users`;
export const SNMP_GET_COMMUNITY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/community`;

//ELAG
export const GET_ELAG_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/config`;
export const CREATE_ELAG_NEW_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/confignew`;
export const GET_ELAG_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/stat`;
export const CLEAR_ELAG_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/updatestat`;

export const UPDATE_ELAG_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/config`;
export const CREATE_NEW_ELAG_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/confignew`;
export const DELETE_ELAG_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/elag/config`;

// Historical
export const GET_HISTORICAL_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/status/historicaldata`;

//TCP Reassembly
export const GET_TCP_REASSEMBLY_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/stat`;
export const CLEAR_TCP_REASSEMBLY_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/clearstat`;
export const GET_TCP_REASSEMBLY_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/config`;
export const UPDATE_TCP_REASSEMBLY_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpreass/updateconfig`;
//TCP ENCAP Common
export const GET_TCP_ENCAP_COMMON = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/common`;

//TCP ENCAP Service
export const GET_TCP_ENCAP_SERVICE_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/configserver`;
export const UPDATE_TCP_ENCAP_SERVICE_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/setconfigserver`;
export const DELETE_TCP_ENCAP_SERVICE_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/configserver`;
export const GET_TCP_ENCAP_SERVICE_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/statserver`;
export const CLEAR_TCP_ENCAP_SERVICE_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/statserver`;

//TCP ENCAP Panel
export const GET_TCP_ENCAP_PANEL_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/configintf`;
export const UPDATE_TCP_ENCAP_PANEL_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/setconfigintf`;
export const DELETE_TCP_ENCAP_PANEL_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/configintf`;
export const GET_TCP_ENCAP_PANEL_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/statintf`;
export const CLEAR_TCP_ENCAP_PANEL_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpencap/statintf`;

//TCP\IP Stack
export const GET_TCPIP_STACK_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpip/config`;
export const UPDATE_TCPIP_STACK_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpipstack/setconfig`;
export const GET_TCPIP_STACK_COMMON_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpip/common`;
export const GET_TCPIP_STACK_GLOBAL_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpip/globalcfg`;

export const UPDATE_TCPIP_STACK_GLOBAL_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/tcpipstack/setglobalcfg`;

//IP Reassembly
export const GET_IP_REASSEMBLY_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ipreass/stat`;
export const CLEAR_IP_REASSEMBLY_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ipreass/clearstat`;

// Flow Regex
export const PRO_GET_FLOWREGEX_CONFIG_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flowregex/config`;
export const PRO_GET_FLOWREGEX_STAT_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flowregex/stat`;

//SIP
export const GET_SIP_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sip/config`;
export const UPDATE_SIP_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sip/setconfig`;

//GRE
export const GET_GRE_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/gre/config`;
export const UPDATE_GRE_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/gre/updateconfig`;

//HW DPDK
export const GET_HWDPDK_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/hwdpdk/stat`;
export const CLEAR_HWDPDK_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/hwdpdk/clear`;

//HTTP2
export const GET_HTTP2_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http2/config`;
export const UPDATE_HTTP2_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http2/setconfig`;

//GTPV2
export const GET_GTPV2_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/gtpv2/config`;
export const GET_GTPV2_STATS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/gtpv2/stat`;
export const CLEAR_GTPV2_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/gtpv2/clearstat`;
export const UPDATE_GTPV2_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/gtpv2/setconfig`;

//HTTP
export const GET_HTTP_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http/config`;
export const UPDATE_HTTP_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http/updateconfig`;
export const GET_HTTP_STATS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http/stat`;
export const CLEAR_HTTP_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http/clearstat`;
export const UPDATE_HTTP_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/http/updatestat`;

//MAP RULE SEARCH
export const GET_MAP_RULE_SEARCHED_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/maprule`;
export const DELETE_MAP = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
export const UPDATE_MAP = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
export const CREATE_MAP = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/map`;
export const GET_MAP_RULE_DATA_BY_ID = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/maprule/id`;
export const CLEAR_MAP_COUNTERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/clear/map-counters`;
export const CLEAR_RULE_COUNTERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/clear/rule-counters`;

export const GET_MAP_RULE_PAGE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/maprulepage`;
export const OVERVIEW_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/maprule`;
export const OVERVIEW_DATA_NMS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/maprulepage`;
export const DELETE_ALL_MEMBERPORTS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/packet-broker/port-channel/members`;
export const DELETE_PARTICULAR_PORT = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/interfaces/update`;
export const GET_OID_LIST_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/custom/oid/list`;

//Flow
export const GET_FLOW_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flow/config`;
export const UPDATE_FLOW_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flow/updateconfig`;

//Ingress Group
export const GET_INGRESS_GROUP_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ingress_group/config`;
export const GET_INGRESS_GROUP_CONFIG_DATA_ID = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ingress_group/id`;
export const UPDATE_INGRESS_GROUP_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/setingress_group/config`;

export const GET_INGRESS_GROUP_STATUS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ingress_group/status`;

export const GET_INGRESS_GROUP_STATS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ingress_group/stat`;
export const CLEAR_INGRESS_GROUP_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ingress_group/updatestat`;
export const CLEAR_INGRESS_GROUP_STATS_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ingress_group/clearStat`;
export const GET_ACL_GROUP_RULE_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/groupId/ruleList`;
export const GET_ACL_GROUP_RULE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/groupId/ruleId`;
export const GET_ACL_GROUP_PRIORITY_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/priority/groupId`;
export const SET_ACL_GROUP_PRIORITY_LIST = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/setconfigrulemap`;

//system mode
export const UPDATE_SYSTEM_MODE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/setsysmode`;
export const GET_SYSTEM_MODE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/mode`;

//system slot
export const UPDATE_SYSTEM_SLOT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/updateslot`;
export const GET_SYSTEM_SLOT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/slot`;

//Netflow
export const GET_NETFLOW_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/config`;
export const UPDATE_NETFLOW_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/updateconfig`;
export const GET_NETFLOW_STAT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/stat`;
export const CLEAR_ALL_NETFLOW_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/clearallstat`;
export const CLEAR_NETFLOW_STAT = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/netflow/updatestat`;

//sflow
export const GET_SFLOW_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/config`;
export const UPDATE_SFLOW_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/updateconfig`;
export const GET_SFLOW_STAT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/stat`;
export const UPDATE_SFLOW_STAT_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sflow/updatestat`;

//Flowregex
export const UPDATE_FLOWREGEX_CONFIG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flowregex/updateconfig`;
export const CLEAR_FLOWREGEX_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flowregex/clearallstat`;
export const UPDATE_FLOWREGEX_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/flowregex/updatestat`;
//sys debug
export const GET_SYSTEM_DEBUG_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/debug/mem_check`;

//license
export const GET_LICENSE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/license`;
export const UPDATE_LICENSE_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/license`;

//SNMP Community
//create
export const CREATE_SNMP_COMMUNITY_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/communityconfignew`;
export const CREATE_SNMP_INFORMS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/informsconfignew`;
export const CREATE_SNMP_TRAPS_DATA = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/trapsconfignew`;
export const CREATE_SNMP_USM_USERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/usmuserconfignew`;

//delete
export const DELETE_ONE_SNMP_TRAP = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/onetraps`;
export const DELETE_ALL_SNMP_TRAPS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/traps`;
export const DELETE_ONE_SNMP_INFORMS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/oneinforms`;
export const DELETE_ALL_SNMP_INFORMS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/informs`;
export const DELETE_ONE_SNMP_COMMUNITY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/onecommunity`;
export const DELETE_ALL_SNMP_COMMUNITY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/community`;
export const DELETE_ONE_SNMP_USM_USERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/oneusmuser`;
export const DELETE_ALL_SNMP_USM_USERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/usmserver`;

//get
export const GET_SNMP_COMMUNITY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/community`;
export const GET_SNMP_TRAPS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/trap`;
export const GET_SNMP_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/config`;
export const GET_SNMP_INFORMS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/inform`;
export const GET_SNMP_USM_USERS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/usm`;

//update
export const UPDATE_SNMP_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/snmp/updateconfig`;

//interface config
export const DEL_INTERFACE_PHY_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interfaces/phyconfig`;
export const UPDATE_INTERFACE_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/setConfig`;
export const GET_INTERFACE_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/phystat`;
export const CLEAR_ALL_INTERFACE_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/clearAllStat`;
export const CLEAR_ONE_INTERFACE_STATS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/clearOneStat`;
export const GET_INTERFACE_STATUS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/status`;
export const GET_INTERFACE_PHY = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/phy`;
export const GET_INTERFACE_INTFCONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/intfconfig`;
export const GET_INTERFACE_INTFINFO = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/intfinfo`;
export const UPDATE_INTF_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interface/setintfconfig`;
export const UPDATE_INTF_PHY_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/interfaces/setphyconfig`;
//system
export const CLEAR_ALL_SYSTEM_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/clearallconfig`;

//syslog
export const GET_SYSLOG_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sfrsyslog/config`;
export const UPDATE_SYSLOG_CONFIG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sfrsyslog/setconfig`;

//Logs
export const GET_SYSTEM_LOGS = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/logs`;

//vpp
export const GET_VPP_CLI = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/rest/v1/vpp/cli`;
//sftm
export const GET_SFTM_COMMON = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/sf_tm/common`;

//DNS
export const GET_DNS_CONFIG_SYNC = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/dns/sync`;
export const GET_DNS_CONFIG_AGE = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/dns/configage`;
export const GET_DNS_CONFIG_DOMAIN = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/dns/configdomain`;
export const UPDATE_DNS_CONFIG_DOMAIN = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/dns/setconfigdomain`;
export const UPDATE_DNS_CONFIG_Age = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/dns/setconfigage`;
export const UPDATE_DNS_SYNC = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/dns/setconfigage`;

//ACL
export const PRO_GET_ACL_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/config`;
export const PRO_ADD_ACL_RULE_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/confignew`;
export const PRO_GET_ACL_RULE_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/configgroup`;
export const PRO_GET_ACL_STATS_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/statGroupId`;
export const PRO_CLEAR_ACL_STATS_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/clearstat`;
export const PRO_UPDATE_ACL_RULE_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/confignew`;
export const PRO_DELETE_ACL_RULE_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/config`;

//Action
// export const PRO_GET_ACTION_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/actions/config`;
export const PRO_GET_ACTION_BY_ID_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/actions/id`;
export const PRO_GET_ACTION_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/actions/list`;
export const PRO_CREATE_ACTION_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/actions/addconfig`;
export const PRO_UPDATE_ACTION_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/actions/addconfig`;
export const PRO_DELETE_ACTION_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/actions/deleteconfig`;

//GROUP

export const PRO_GET_GROUP_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/acl/config`;
export const PRO_GET_RULE2ACTION_URL = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/ruletoaction/config`;

//sfcfg
export const GET_SF_CFG = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfcfg`;
//NOS Information
export const GET_NOS_INFORMATION = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/fusionnos`;
