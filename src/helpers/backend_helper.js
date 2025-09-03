import { APIClient } from "./api_helper";

import * as url from "./url_helper";

const api = new APIClient();

// Gets the logged in user data from local session
export const getLoggedInUser = () => {
  const user = sessionStorage.getItem("authUser");
  if (user) return JSON.parse(user);
  return null;
};

// //is user is logged in
export const isUserAuthenticated = () => {
  return getLoggedInUser() !== null;
};

// Register Method
export const postFakeRegister = (data) =>
  api.create(url.POST_FAKE_REGISTER, data);

// Login Method
export const postFakeLogin = (data) => api.create(url.POST_FAKE_LOGIN, data);

// postForgetPwd
export const postFakeForgetPwd = (data) =>
  api.create(url.POST_FAKE_PASSWORD_FORGET, data);

// Edit profile
export const postJwtProfile = (data) =>
  api.create(url.POST_EDIT_JWT_PROFILE, data);

export const postFakeProfile = (data) =>
  api.update(url.POST_EDIT_PROFILE + "/" + data.idx, data);

// Register Method
export const postJwtRegister = (url, data) => {
  return api.create(url, data).catch((err) => {
    var message;
    if (err.response && err.response.status) {
      switch (err.response.status) {
        case 404:
          message = "Sorry! the page you are looking for could not be found";
          break;
        case 500:
          message =
            "Sorry! something went wrong, please contact our support team";
          break;
        case 401:
          message = "Invalid credentials";
          break;
        default:
          message = err[1];
          break;
      }
    }
  });
};

// Login Method
export const postJwtLogin = (data) => api.create(url.POST_FAKE_JWT_LOGIN, data);

export const postJwtLogOut = (data) =>
  api.create(url.POST_FAKE_JWT_LOGOUT, data);

// postForgetPwd
export const postJwtForgetPwd = (data) =>
  api.create(url.POST_FAKE_JWT_PASSWORD_FORGET, data);

// postSocialLogin
export const postSocialLogin = (data) => api.create(url.SOCIAL_LOGIN, data);

// Calendar
// get Events
export const getEvents = () => api.get(url.GET_EVENTS);

// get Events
export const getCategories = () => api.get(url.GET_CATEGORIES);

// get Upcomming Events
export const getUpCommingEvent = () => api.get(url.GET_UPCOMMINGEVENT);

// add Events
export const addNewEvent = (event) => api.create(url.ADD_NEW_EVENT, event);

// update Event
export const updateEvent = (event) => api.put(url.UPDATE_EVENT, event);

// delete Event
export const deleteEvent = (event) =>
  api.delete(url.DELETE_EVENT, { headers: { event } });

// Chat
// get Contact
// export const getDirectContact = () => api.get(url.GET_DIRECT_CONTACT);

// get Messages
// export const getMessages = (roomId) =>
//   api.get(`${url.GET_MESSAGES}/${roomId}`, { params: { roomId } });

// add Message
//export const addMessage = (message) => api.create(url.ADD_MESSAGE, message);

// add Message
// export const deleteMessage = (message) =>
//   api.delete(url.DELETE_MESSAGE, { headers: { message } });

// get Channels
//export const getChannels = () => api.get(url.GET_CHANNELS);

// MailBox
//get Mail
//export const getMailDetails = () => api.get(url.GET_MAIL_DETAILS);

// delete Mail
// export const deleteMail = (forId) =>
//   api.delete(url.DELETE_MAIL, { headers: { forId } });

// Ecommerce
// get Products
//export const getProducts = () => api.get(url.GET_PRODUCTS);

// delete Product
// export const deleteProducts = (product) =>
//   api.delete(url.DELETE_PRODUCT + "/" + product);

// add Products
// export const addNewProduct = (product) =>
//   api.create(url.ADD_NEW_PRODUCT, product);

// update Products
// export const updateProduct = (product) =>
//   api.update(url.UPDATE_PRODUCT + "/" + product._id, product);

// get Orders
// export const getOrders = () => api.get(url.GET_ORDERS);

// add Order
//export const addNewOrder = (order) => api.create(url.ADD_NEW_ORDER, order);

// update Order
// export const updateOrder = (order) =>
//   api.update(url.UPDATE_ORDER + "/" + order._id, order);

// delete Order
// export const deleteOrder = (order) =>
//   api.delete(url.DELETE_ORDER + "/" + order);

// get Customers
//export const getCustomers = () => api.get(url.GET_CUSTOMERS);

// add Customers
// export const addNewCustomer = (customer) =>
//   api.create(url.ADD_NEW_CUSTOMER, customer);

// update Customers
// export const updateCustomer = (customer) =>
//   api.update(url.UPDATE_CUSTOMER + "/" + customer._id, customer);

// delete Customers
// export const deleteCustomer = (customer) =>
//   api.delete(url.DELETE_CUSTOMER + "/" + customer);

// get Sellers
//export const getSellers = () => api.get(url.GET_SELLERS);

// Project
// get Project list
//export const getProjectList = () => api.get(url.GET_PROJECT_LIST);

// Tasks
// get Task
//export const getTaskList = () => api.get(url.GET_TASK_LIST);

// add Task
//export const addNewTask = (task) => api.create(url.ADD_NEW_TASK, task);

// update Task
// export const updateTask = (task) =>
//   api.update(url.UPDATE_TASK + "/" + task._id, task);

// delete Task
//export const deleteTask = (task) => api.delete(url.DELETE_TASK + "/" + task);

// CRM
// get Contacts
//export const getContacts = () => api.get(url.GET_CONTACTS);

// add Contact
// export const addNewContact = (contact) =>
//   api.create(url.ADD_NEW_CONTACT, contact);

// update Contact
// export const updateContact = (contact) =>
//   api.update(url.UPDATE_CONTACT + "/" + contact._id, contact);

// delete Contact
// export const deleteContact = (contact) =>
//   api.delete(url.DELETE_CONTACT + "/" + contact);

// get Companies
//export const getCompanies = () => api.get(url.GET_COMPANIES);

// add Companies
// export const addNewCompanies = (company) =>
//   api.create(url.ADD_NEW_COMPANIES, company);

// update Companies
// export const updateCompanies = (company) =>
//   api.update(url.UPDATE_COMPANIES + "/" + company._id, company);

// delete Companies
// export const deleteCompanies = (company) =>
//   api.delete(url.DELETE_COMPANIES + "/" + company);

// get Deals
//export const getDeals = () => api.get(url.GET_DEALS);

// get Leads
//export const getLeads = () => api.get(url.GET_LEADS);

// add Lead
//export const addNewLead = (lead) => api.create(url.ADD_NEW_LEAD, lead);

// update Lead
// export const updateLead = (lead) =>
//   api.update(url.UPDATE_LEAD + "/" + lead._id, lead);

// delete Lead
//export const deleteLead = (lead) => api.delete(url.DELETE_LEAD + "/" + lead);

// Crypto
// Transation
//export const getTransationList = () => api.get(url.GET_TRANSACTION_LIST);

// Order List
//export const getOrderList = () => api.get(url.GET_ORDRER_LIST);

// Invoice
//get Invoice
//export const getInvoices = () => api.get(url.GET_INVOICES);

// add Invoice
// export const addNewInvoice = (invoice) =>
//   api.create(url.ADD_NEW_INVOICE, invoice);

// update Invoice
// export const updateInvoice = (invoice) =>
//   api.update(url.UPDATE_INVOICE + "/" + invoice._id, invoice);

// delete Invoice
// export const deleteInvoice = (invoice) =>
//   api.delete(url.DELETE_INVOICE + "/" + invoice);

// Support Tickets
// Tickets
//export const getTicketsList = () => api.get(url.GET_TICKETS_LIST);

// add Tickets
//export const addNewTicket = (ticket) => api.create(url.ADD_NEW_TICKET, ticket);

// update Tickets
// export const updateTicket = (ticket) =>
//   api.update(url.UPDATE_TICKET + "/" + ticket._id, ticket);

// delete Tickets
// export const deleteTicket = (ticket) =>
//   api.delete(url.DELETE_TICKET + "/" + ticket);

// Dashboard Analytics

// Sessions by Countries
//export const getAllData = () => api.get(url.GET_ALL_DATA);
//export const getHalfYearlyData = () => api.get(url.GET_HALFYEARLY_DATA);
//export const getMonthlyData = () => api.get(url.GET_MONTHLY_DATA);

// Audiences Metrics
// export const getAllAudiencesMetricsData = () =>
//   api.get(url.GET_ALLAUDIENCESMETRICS_DATA);
// export const getMonthlyAudiencesMetricsData = () =>
//   api.get(url.GET_MONTHLYAUDIENCESMETRICS_DATA);
// export const getHalfYearlyAudiencesMetricsData = () =>
//   api.get(url.GET_HALFYEARLYAUDIENCESMETRICS_DATA);
// export const getYearlyAudiencesMetricsData = () =>
//   api.get(url.GET_YEARLYAUDIENCESMETRICS_DATA);

// Users by Device
// export const getTodayDeviceData = () => api.get(url.GET_TODAYDEVICE_DATA);
// export const getLastWeekDeviceData = () => api.get(url.GET_LASTWEEKDEVICE_DATA);
// export const getLastMonthDeviceData = () =>
//   api.get(url.GET_LASTMONTHDEVICE_DATA);
// export const getCurrentYearDeviceData = () =>
//   api.get(url.GET_CURRENTYEARDEVICE_DATA);

// Audiences Sessions by Country
// export const getTodaySessionData = () => api.get(url.GET_TODAYSESSION_DATA);
// export const getLastWeekSessionData = () =>
//   api.get(url.GET_LASTWEEKSESSION_DATA);
// export const getLastMonthSessionData = () =>
//   api.get(url.GET_LASTMONTHSESSION_DATA);
// export const getCurrentYearSessionData = () =>
//   api.get(url.GET_CURRENTYEARSESSION_DATA);

// Dashboard CRM

// Balance Overview
// export const getTodayBalanceData = () => api.get(url.GET_TODAYBALANCE_DATA);
// export const getLastWeekBalanceData = () =>
//   api.get(url.GET_LASTWEEKBALANCE_DATA);
// export const getLastMonthBalanceData = () =>
//   api.get(url.GET_LASTMONTHBALANCE_DATA);
// export const getCurrentYearBalanceData = () =>
//   api.get(url.GET_CURRENTYEARBALANCE_DATA);

// Dial Type
// export const getTodayDealData = () => api.get(url.GET_TODAYDEAL_DATA);
// export const getWeeklyDealData = () => api.get(url.GET_WEEKLYDEAL_DATA);
// export const getMonthlyDealData = () => api.get(url.GET_MONTHLYDEAL_DATA);
// export const getYearlyDealData = () => api.get(url.GET_YEARLYDEAL_DATA);

// Sales Forecast
// export const getOctSalesData = () => api.get(url.GET_OCTSALES_DATA);
// export const getNovSalesData = () => api.get(url.GET_NOVSALES_DATA);
// export const getDecSalesData = () => api.get(url.GET_DECSALES_DATA);
// export const getJanSalesData = () => api.get(url.GET_JANSALES_DATA);

// Dashboard Ecommerce
// Revenue
// export const getAllRevenueData = () => api.get(url.GET_ALLREVENUE_DATA);
// export const getMonthRevenueData = () => api.get(url.GET_MONTHREVENUE_DATA);
// export const getHalfYearRevenueData = () =>
//   api.get(url.GET_HALFYEARREVENUE_DATA);
// export const getYearRevenueData = () => api.get(url.GET_YEARREVENUE_DATA);

// Dashboard Crypto
// Portfolio
// export const getBtcPortfolioData = () => api.get(url.GET_BTCPORTFOLIO_DATA);
// export const getUsdPortfolioData = () => api.get(url.GET_USDPORTFOLIO_DATA);
// export const getEuroPortfolioData = () => api.get(url.GET_EUROPORTFOLIO_DATA);

// Market Graph
// export const getAllMarketData = () => api.get(url.GET_ALLMARKETDATA_DATA);
// export const getYearMarketData = () => api.get(url.GET_YEARMARKET_DATA);
// export const getMonthMarketData = () => api.get(url.GET_MONTHMARKET_DATA);
// export const getWeekMarketData = () => api.get(url.GET_WEEKMARKET_DATA);
// export const getHourMarketData = () => api.get(url.GET_HOURMARKET_DATA);

// Dashboard Project
// Project Overview
// export const getAllProjectData = () => api.get(url.GET_ALLPROJECT_DATA);
// export const getMonthProjectData = () => api.get(url.GET_MONTHPROJECT_DATA);
// export const gethalfYearProjectData = () =>
//   api.get(url.GET_HALFYEARPROJECT_DATA);
// export const getYearProjectData = () => api.get(url.GET_YEARPROJECT_DATA);

// Project Status
// export const getAllProjectStatusData = () =>
//   api.get(url.GET_ALLPROJECTSTATUS_DATA);
// export const getWeekProjectStatusData = () =>
//   api.get(url.GET_WEEKPROJECTSTATUS_DATA);
// export const getMonthProjectStatusData = () =>
//   api.get(url.GET_MONTHPROJECTSTATUS_DATA);
// export const getQuarterProjectStatusData = () =>
//   api.get(url.GET_QUARTERPROJECTSTATUS_DATA);

// Dashboard NFT
// Marketplace
// export const getAllMarketplaceData = () => api.get(url.GET_ALLMARKETPLACE_DATA);
// export const getMonthMarketplaceData = () =>
//   api.get(url.GET_MONTHMARKETPLACE_DATA);
// export const gethalfYearMarketplaceData = () =>
//   api.get(url.GET_HALFYEARMARKETPLACE_DATA);
// export const getYearMarketplaceData = () =>
//   api.get(url.GET_YEARMARKETPLACE_DATA);

// Project
// export const addProjectList = (project) =>
//   api.create(url.ADD_NEW_PROJECT, project);
// export const updateProjectList = (project) =>
//   api.put(url.UPDATE_PROJECT, project);
// export const deleteProjectList = (project) =>
//   api.delete(url.DELETE_PROJECT, { headers: { project } });

// Pages > Team
// export const getTeamData = (team) => api.get(url.GET_TEAMDATA, team);
// export const deleteTeamData = (team) =>
//   api.delete(url.DELETE_TEAMDATA, { headers: { team } });
// export const addTeamData = (team) => api.create(url.ADD_NEW_TEAMDATA, team);
// export const updateTeamData = (team) => api.put(url.UPDATE_TEAMDATA, team);

// File Manager

// Folder
// export const getFolders = (folder) => api.get(url.GET_FOLDERS, folder);
// export const deleteFolder = (folder) =>
//   api.delete(url.DELETE_FOLDER, { headers: { folder } });
// export const addNewFolder = (folder) => api.create(url.ADD_NEW_FOLDER, folder);
// export const updateFolder = (folder) => api.put(url.UPDATE_FOLDER, folder);

// File
// export const getFiles = (file) => api.get(url.GET_FILES, file);
// export const deleteFile = (file) =>
//   api.delete(url.DELETE_FILE, { headers: { file } });
// export const addNewFile = (file) => api.create(url.ADD_NEW_FILE, file);
// export const updateFile = (file) => api.put(url.UPDATE_FILE, file);

// To Do
// export const getTodos = (todo) => api.get(url.GET_TODOS, todo);
// export const deleteTodo = (todo) =>
//   api.delete(url.DELETE_TODO, { headers: { todo } });
// export const addNewTodo = (todo) => api.create(url.ADD_NEW_TODO, todo);
// export const updateTodo = (todo) => api.put(url.UPDATE_TODO, todo);

// To do Project
// export const getProjects = (project) => api.get(url.GET_PROJECTS, project);
// export const addNewProject = (project) =>
//   api.create(url.ADD_NEW_TODO_PROJECT, project);

//Job Application
//export const getJobApplicationList = () => api.get(url.GET_APPLICATION_LIST);

//API Key
export const getAPIKey = () => api.get(url.GET_API_KEY);

// Map Operations
export const getAddedMaps = () => api.get(url.ADD_MAPS_URL);

export const getDemoData = () => api.get(url.GET_DEMO_DATA);

// Packet Broker Interfaces
export const getPacketBrokerInterfacesData = (deviceId) =>
  api.create(url.GET_PACKET_BROKER_INTERFACES_DATA, { deviceId: deviceId });
export const setPacketBrokerInterfacesData = (interfaceData) =>
  api.create(url.SET_PACKET_BROKER_INTERFACES_DATA, interfaceData);

// Map configuration
export const getMapConfigData = () => api.get(url.GET_MAP_CONFIG_DATA);
export const setMapConfigData = (mapdata) =>
  api.create(url.SET_MAP_DATA, mapdata);

// Maps  = (project) => api.get(url.GET_PROJECTS, project);
export const getMapDataList = () => api.get(url.GET_MAP_DATA);
export const setMapData = (data) => api.create(url.SET_MAP_DATA, data);
export const putMapData = (mapdata) =>
  api.put(url.SET_MAP_CONFIG_DATA, mapdata);
// export const deleteMapData = (mapid) =>
//   api.delete(url.DELETE_MAP_DATA, { data: mapid });

export const deleteMapData = (data) =>
  api.delete(url.DELETE_MAP_DATA, data );

// Rules
export const getRuleData = (data) => api.create(url.GET_RULE_DATA, data);
export const getOneRuleData = (data) =>
  api.create(url.GET_RULE_DATA_BY_ID, data);
export const setRuleData = (data) => api.create(url.SET_RULE_DATA, data);
export const putRuleData = (mapdata) =>
  api.put(url.SET_MAP_CONFIG_DATA, mapdata);
export const deleteRuleData = (delData) =>
  api.delete(url.DELETE_RULE_DATA, { data: delData });
export const getRuleStatisticsData = (data) =>
  api.create(url.MAP_RULE_FILTER, data);
export const getRuleCountersData = (data) =>
  api.create(url.CLEAR_MAP_COUNTERS, data);
export const getOneRuleCountersData = (data) =>
  api.create(url.CLEAR_RULE_COUNTERS, data);

// Portchannel
export const getPortchannelData = () => api.get(url.GET_PORTCHANNEL_DATA);
export const setPortchannelData = (portdata) =>
  api.create(url.SET_PORTCHANNEL_DATA, portdata);
export const putPortchannelData = (portdata) =>
  api.put(url.UPDATE_PORTCHANNEL_DATA, { data: portdata });
export const deletePortchannelData = (portid) =>
  api.delete(url.DELETE_PORTCHANNEL, { data: portid });

export const deletePortchannelallmembers = (pid) =>
  api.delete(url.DELETE_PORTCHANNEL_ALL_MEMBERS, pid);
export const deletePortchannelParticularMembersData = (pid, ports) =>
  api.delete(url.DELETE_PORTCHANNEL_ALL_MEMBERS + "/" + pid + "/ports");

// Interface counter
// // Portchannel
// export const getPortchannelData = () => api.get();
// export const setPortchannelData = (mapdata) =>
//   api.create(url.SET_MAP_CONFIG_DATA, mapdata);
// export const putPortchannelData = (mapdata) =>
//   api.put(url.SET_MAP_CONFIG_DATA, mapdata);
// export const deletePortchannelData = (mapdata) =>
//   api.delete(url.SET_MAP_CONFIG_DATA, mapdata);
export const getInterfacecountData = () => api.get(url.GET_INTERFACE_COUNT);

// DPBSTAT
export const getDPBSTATData = () => api.get();

// TOPOLOGY VIEWER
export const getNodesData = () => {
  return api.get(url.GET_NODES_DATA);
};
export const getEdgesData = () => api.get(url.GET_EDGES_DATA);

// Devices List
export const getDevicesData = () => api.get(url.GET_DEVICES_DATA);
export const deleteDevicesData = (deviceIds) => {
  return api.delete(url.DELETE_DEVICES_DATA, {
    deviceId: deviceIds.payload,
  });
};
export const getDeviceProcessInfo = (deviceid, filterby) =>
  api.create(url.GET_DEVICE_INFO_FILTER, {
    deviceId: deviceid,
    filterBy: filterby,
  });
export const getDeviceSystemInfo = (deviceid) =>
  api.create(url.GET_SYSTEM_INFO_FILTER, {
    deviceId: deviceid,
  });
export const getDeviceStatsInfo = (deviceid) =>
  api.create(url.GET_STATS_INFO_FILTER, {
    deviceId: deviceid,
  });

export const deleteDeviceStatsInfo = (deviceid) =>
  api.create(url.DELETE_STATS_INFO_FILTER, {
    deviceId: deviceid,
  });

export const updateDeviceSetting = (deviceInfo) =>
  api.put(url.UPDATE_DEVICE_SETTING, deviceInfo);

// Interfaces List
export const getInterfacesData = (deviceId) => {
  const payload =
    typeof deviceId === "object" && deviceId !== null ? deviceId : { deviceId };
  return api.create(url.GET_INTERFACES_DATA, payload);
};
export const getInterfaceConfigData = (interfaceConfigData) =>
  api.create(url.GET_INTERFACE_DATA, interfaceConfigData);
export const updateInteterfacesData = (interfaceConfigData) =>
  api.create(url.UPDATE_INTERFACES_DATA, interfaceConfigData);

// Interfaces X-Connect
export const getXConnectInterfaceData = (deviceId) =>
  api.create(url.GET_X_CONNECT_INTERFACES_DATA, { deviceId: deviceId });
export const setXConnectInterfaceData = (interfaceData) =>
  api.create(url.SET_X_CONNECT_INTERFACES_DATA, interfaceData);
export const getXConnectData = (xConnectId) =>
  api.get(url.GET_X_CONNECT_DATA, { xConnectId: xConnectId });
export const setXConnectData = (xConnectData) =>
  api.create(url.SET_X_CONNECT_DATA, xConnectData);
export const deleteXConnectData = (xConnectData) =>
  api.delete(url.DELETE_X_CONNECT_DATA, {
    data: {
      deviceId: xConnectData.deviceId,
      connectionName: xConnectData.connectionName,
    },
  });

// User
export const getUserData = () => api.get(url.GET_USER_DATA);
export const getUserDataById = (userId) =>
  api.get(url.GET_USER_DATA_BY_ID + "/" + userId);
export const setUserData = (userdata) =>
  api.create(url.SET_USER_DATA, userdata);
export const putUserData = (userdata) => api.put(url.PUT_USER_DATA, userdata);
export const deleteUserById = (userId) =>
  api.delete(url.GET_USER_DATA + "/" + userId);
export const adduserData = (data) => api.create(url.SET_USER_DATA, data);
export const changePassword = (userdata) =>
  api.put(url.CHANGE_PASSWORD, userdata);

// Alarms
export const getAlarmsData = () => api.get(url.GET_ALARMS_DATA);

// Alarms
export const getAlarmEventsData = () => api.get(url.ALARM_EVENTS_URL);

export const deleteAlarmEventsData = (deviceIds) => {
  return api.delete(url.ALARM_EVENTS_URL, {
    data: {
      deviceId: deviceIds.payload,
    },
  });
};

export const deleteParticularAlarmEventsData = (deviceIds, name) => {
  return api.delete(url.ALARM_EVENTS_URL, {
    deviceIds: deviceIds,
    name: name,
  });
};
// Dashboard
export const getDashboardData = () => api.get(url.GET_DASHBOARD_DATA);

//Optical Monitor
export const getOpticalMonitorData = (deviceId, filterBy) =>
  api.create(url.GET_OPTICAL_MONITOR_DATA, {
    deviceId: deviceId,
    filterBy: filterBy,
  });

//Device  Historical Info
export const setDeviceHistoricalInfo = (data) => {
  return api.create(url.SET_DEVICE_HISTORICAL_INFO, data);
};

//Device Custom Graph List
export const getDeviceCustumGraphList = (deviceId) =>
  api.create(url.GET_DEVICE_CUSTOM_GRAPH_LIST, { deviceId: deviceId });

//Device Custom Field adding
export const CreateCustumField = (data) =>
  api.create(url.CREAT_CUSTUM_OID_LIST, data);

//Get OID List
export const getOidList = (deviceId) =>
  api.create(url.GET_OID_LIST_URL, { deviceId: deviceId });

//Delete OID

export const deleteOidList = (data) =>
  api.delete(url.DELETE_OID_LIST, { data });

//Device  Polling Interval
export const setDevicePollingInterval = (data) => {
  return api.create(url.SET_DEVICE_POLLING_INTERVAL + data);
};

//Device  Process Interval
export const setDeviceProcessInterval = (data) => {
  return api.create(url.SET_DEVICE_PROCESS_INTERVAL + data);
};

//Device Polling Set
export const setDevicePolling = (data) => {
  return api.create(url.SET_DEVICE_POLLING, data);
};

//Device Polling Get
export const getDevicePolling = (data) => {
  return api.create(url.GET_DEVICE_POLLING, data);
};

//Device Credentials Get
export const getDeviceCredentials = (data) => {
  return api.create(url.GET_DEVICE_CREDENTIALS, data);
};

//VERIFY_LICENSE_KEY
export const verifyLicenseKey = (data) => {
  return api.create(url.VERIFY_LICENSE_KEY, data);
};
export const setLicenseKey = (data) => {
  return api.create(url.SET_LICENSE_KEY, data);
};
export const deleteLicenseKey = (data) => {
  return api.delete(url.DELETE_LICENSE_KEY, data);
};
export const deleteAddonLicenseKey = (data) => {
  return api.delete(url.DELETE_ADDONLICENSE_KEY, data);
};
export const addonLicenseKey = (data) => {
  return api.create(url.ADDON_LICENSE_KEY, data);
};

//REBOOT_DEVICE
export const rebootDevice = (data) => {
  return api.create(url.REBOOT_DEVICE, data);
};

// SYSLOG Data
export const getSysLogData = (data) => {
  return api.get(url.GET_SYSLOG_DATA, data);
};

export const RegisterDeviceHelper = (deviceIds) => {
  return api.create(url.REGISTER_DEVICE_URL, { deviceId: deviceIds.payload });
};

export const SyslogDeviceMgmtIPHelper = (server_ips) => {
  return api.create(url.SYSLOG_MGMT_IP, { server_ip: server_ips.payload });
};

export const getAlarmsEventsDataHelper = (data) => {
  return api.get(url.ALARM_EVENTS_URL, data);
};

export const getEventsLogDataHelper = (params) => {
  const queryString = new URLSearchParams(params).toString();
  return api.get(`${url.EVENTS_LOG_URL}?${queryString}`);
};

export const clearEventsLogDataHelper = () => {
  return api.delete(url.EVENTS_LOG_URL);
};

export const PostAlarmEventsHeper = (pageNo) => {
  return api.create(url.ALARM_EVENTS_URL, pageNo.payload);
};
//POST_DEVICE_LOGS_URL
export const PostDeviceAlarmEventsHeper = (pageNo) => {
  return api.create(url.ALARM_EVENTS_URL, pageNo.payload);
};

export const PostDeviceLogsHeper = (pageNo) => {
  return api.create(url.POST_DEVICE_LOGS_URL, pageNo.payload);
};

export const PostLatestAlarmEventsHeper = (pageNo) => {
  return api.create(url.ALARM_EVENTS_URL, pageNo.payload);
};
export const DeleteAllDeviceAlarmsHelper = () => {
  return api.delete(url.DELETE_ALL_DEVICE_ALARMS_EVENT_URL);
};

export const DeleteParticularAlarmsHelper = (pageNo) => {
  return api.delete(url.ALARM_EVENTS_URL, pageNo.payload);
};
export const DeleteParticularDeviceAllAlarmsHelper = (pageNo) => {
  return api.delete(url.ALARM_EVENTS_URL, pageNo.payload);
};

// export const getISISDataHelper = () => {
//   return api.get(url.OCNOS_ISIS_GET_URL, { data });
// };

export const getISISDataHelper = (data) =>
  api.get(url.OCNOS_ISIS_GET_URL, { deviceId: data });

// cli user management
export const getcliuser = (data) => {
  return api.create(url.GET_CLI_USER_BY_ID, data);
};
export const updatecliuser = (data) => {
  return api.create(url.UPDATE_CLI_USER, data);
};
export const addcliuser = (data) => {
  return api.create(url.ADD_CLI_USER, data);
};
export const deletecliuser = (data) => {
  return api.delete(url.DELETE_CLI_USER, data);
};

// image versioning and upgrade
export const getimageversion = (data) => {
  return api.create(url.GET_IMAGE_VERSION, data);
};
export const setimageversion = (data) => {
  return api.create(url.SET_IMAGE_VERSION, data);
};
export const setimageupgrade = (data) => {
  return api.create(url.SET_IMAGE_UPGRADE, data);
};

// Route ip

export const getrouteipdata = (data) => {
  return api.create(url.GET_ROUTE_IP_URL, data);
};
export const putrouteipdata = (data) => {
  return api.create(url.PUT_ROUTE_IP_URL, data);
};
export const createrouteipdata = (data) => {
  return api.create(url.CREATE_ROUTE_IP_URL, data);
};

export const deleterouteipdata = (data) => {
  return api.delete(url.DELETE_ROUTE_IP_URL, data);
};

// Mgmt ip

export const getmgmtipdata = (data) => {
  return api.create(url.GET_MGMT_IP_URL, data);
};
export const putmgmtipdata = (data) => {
  return api.create(url.PUT_MGMT_IP_URL, data);
};
export const createmgmtipdata = (data) => {
  return api.create(url.CREATE_MGMT_IP_URL, data);
};

export const deletemgmtipdata = (data) => {
  return api.delete(url.DELETE_MGMT_IP_URL, data);
};

// Get license list
export const getLicenseListhelper = (data) => {
  return api.create(url.GET_LICENSE_LIST_URL, data);
};

//Get Map Data By Posting Device ID

export const getMapDataByDeviceID = (deviceID) => {
  return api.create(url.GET_MAP_DATAS_BY_DEVICEID, deviceID);
};

// ****************************
// Advanced Packet Broker
// ****************************
// Get device list
export const pro_get_device_list = (deviceID) => {
  return api.create(url.PRO_GET_DEVICE_LIST_URL, deviceID);
};
// Get system info
export const pro_get_system_info = (data) => {
  return api.create(url.PRO_GET_SYSTEM_INFO_URL, data);
};
// Get sflow config
export const pro_get_sflow_config = (data) => {
  return api.create(url.PRO_GET_SFLOW_CONFIG_URL, data);
};
// Get sflow stat
export const pro_get_sflow_stat = (data) => {
  return api.create(url.PRO_GET_SFLOW_STAT_URL, data);
};
// Get netflow config
export const pro_get_netflow_config = (data) => {
  return api.create(url.PRO_GET_NETFLOW_CONFIG_URL, data);
};
// Get netflow stat
export const pro_get_netflow_stat = (data) => {
  return api.create(url.PRO_GET_NETFLOW_STAT_URL, data);
};

// Get interface config
export const pro_get_interface_config = (data) => {
  return api.create(url.PRO_GET_INTERFACE_CONFIG_URL, data);
};

// Set interface config
export const pro_set_interface_config = (data) => {
  return api.create(url.PRO_SET_INTERFACE_CONFIG_URL, data);
};
// Get interface stat
export const pro_get_interface_stat = (data) => {
  return api.create(url.PRO_GET_INTERFACE_STAT_URL, data);
};

// Get interface status
export const pro_get_interface_initinfo = (data) => {
  return api.create(url.GET_INTERFACE_INTFINFO, data);
};

// Get interface init config
export const pro_get_interface_init_config = (data) => {
  return api.create(url.GET_INTERFACE_INTFCONFIG, data);
};

// Get interface phy
export const pro_get_interface_phy = (data) => {
  return api.create(url.PRO_GET_INTERFACE_PHY_URL, data);
};

// Get flowregex config
export const pro_get_flowregex_config = (data) => {
  return api.create(url.PRO_GET_FLOWREGEX_CONFIG_URL, data);
};
// Get flowregex stat
export const pro_get_flowregex_stat = (data) => {
  return api.create(url.PRO_GET_FLOWREGEX_STAT_URL, data);
};

//GET ELAG STATS
export const GET_ELAG_STATS = (data) => {
  return api.create(url.GET_ELAG_STATS, data);
};

//CLEAR ELAG STATS
export const CLEAR_ELAG_STATS = (data) => {
  return api.create(url.CLEAR_ELAG_STATS, data);
};

//GET TCP REASSEMBLY STATS
export const GET_TCP_REASSEMBLY_STATS = (data) => {
  return api.create(url.GET_TCP_REASSEMBLY_STATS, data);
};

//GET TCP REASSEMBLY CONFIG
export const GET_TCP_REASSEMBLY_CONFIG = (data) => {
  return api.create(url.GET_TCP_REASSEMBLY_CONFIG, data);
};

//TCP ENCAP COMMON
export const GET_TCP_ENCAP_COMMON = (data) => {
  return api.create(url.GET_TCP_ENCAP_COMMON, data);
};

//TCP ENCAP SERVICE CONFIG
export const GET_TCP_ENCAP_SERVICE_CONFIG = (data) => {
  return api.create(url.GET_TCP_ENCAP_SERVICE_CONFIG, data);
};

//TCP ENCAP SERVICE STATS
export const GET_TCP_ENCAP_SERVICE_STATS = (data) => {
  return api.create(url.GET_TCP_ENCAP_SERVICE_STATS, data);
};

//TCP ENCAP PANEL CONFIG
export const GET_TCP_ENCAP_PANEL_CONFIG = (data) => {
  return api.create(url.GET_TCP_ENCAP_PANEL_CONFIG, data);
};

//TCP ENCAP PANEL STATS
export const GET_TCP_ENCAP_PANEL_STATS = (data) => {
  return api.create(url.GET_TCP_ENCAP_PANEL_STATS, data);
};

//TCP\IP STACK
export const GET_TCPIP_STACK_CONFIG = (data) => {
  return api.create(url.GET_TCPIP_STACK_CONFIG, data);
};

//TCP\IP STACK GLOBAL CONFIG
export const GET_TCPIP_STACK_GLOBAL_CONFIG = (data) => {
  return api.create(url.GET_TCPIP_STACK_GLOBAL_CONFIG, data);
};

//TCP\IP STACK COMMON CONFIG
export const GET_TCPIP_STACK_COMMON = (data) => {
  return api.create(url.GET_TCPIP_STACK_COMMON_CONFIG, data);
};

//IP REASSEMBLY STATS
export const GET_IP_REASSEMBLY_STATS = (data) => {
  return api.create(url.GET_IP_REASSEMBLY_STATS, data);
};

//SIP CONFIG
export const GET_SIP_CONFIG = (data) => {
  return api.create(url.GET_SIP_CONFIG_DATA, data);
};

//GRE CONFIG
export const GET_GRE_CONFIG = (data) => {
  return api.create(url.GET_GRE_CONFIG_DATA, data);
};

//HW DPDK STATS
export const GET_HWDPDK_STATS = (data) => {
  return api.create(url.GET_HWDPDK_STATS, data);
};

//GTPV2 CONFIG
export const GET_GTPV2_CONFIG_DATA = (data) => {
  return api.create(url.GET_GTPV2_CONFIG_DATA, data);
};

// GTPV2 STATS
export const GET_GTPV2_STATS_DATA = (data) => {
  return api.create(url.GET_GTPV2_STATS_DATA, data);
};

//HTTP CONFIG
export const GET_HTTP_CONFIG_DATA = (data) => {
  return api.create(url.GET_HTTP_CONFIG_DATA, data);
};

//HTTP STATS
export const GET_HTTP_STATS_DATA = (data) => {
  return api.create(url.GET_HTTP_STATS_DATA, data);
};

export const deleteAllMemberPorts = (mapid) =>
  api.delete(url.DELETE_ALL_MEMBERPORTS_DATA, { data: mapid });

export const deleteParticularPort = (portid) =>
  api.create(url.DELETE_PARTICULAR_PORT, portid);
//Getting Data for Overview page in Configuration Page and Third Pane
export const getOverviewData = (deviceId) => {
  return api.create(url.GET_MAP_RULE_PAGE, deviceId);
};

//====================================================
//==================== SNMP ===========================
//====================================================

export const getSnmpConfig = (deviceId) => {
  return api.create(url.GET_SNMP_CONFIG, deviceId);
};

export const updateSnmpConfig = (payload) => {
  return api.create(url.UPDATE_SNMP_CONFIG, payload);
};

// snmp community

export const getsnmpcommdata = (data) => {
  return api.create(url.SNMP_COMM_LIST_URL, data);
};

export const createsnmpcommdata = (data) => {
  return api.create(url.SNMP_COMM_URL, data);
};

export const deletesnmpcommdata = (data) => {
  return api.delete(url.SNMP_COMM_URL, data);
};

// snmp trap getsnmptrapdata

export const getsnmptrapdata = (data) => {
  return api.create(url.SNMP_TRAP_LIST_URL, data);
};
export const putsnmptrapdata = (data) => {
  return api.create(url.SNMP_TRAP_URL, data);
};
export const createsnmptrapdata = (data) => {
  return api.create(url.SNMP_TRAP_URL, data);
};

export const deletesnmptrapdata = (data) => {
  return api.delete(url.SNMP_TRAP_URL, data);
};

//SNMP GET USERS
export const SNMP_get_users = (data) => {
  return api.create(url.SNMP_GET_USERS, data);
};

//SNMP GET COMMUNITY
export const SNMP_get_community = (data) => {
  return api.create(url.SNMP_GET_COMMUNITY, data);
};

//SNMP GET INFORMS
export const SNMP_get_informs = (data) => {
  return api.create(url.SNMP_GET_INFORMS, data);
};

//SNMP GET CONFIG
export const SNMP_get_config = (data) => {
  return api.create(url.SNMP_GET_CONFIG, data);
};

// GET SNMP CONFIGURATION DATA
export const SNMP_get_Conf = (data) => {
  return api.create(url.SNMP_GET_CONFIG, data);
};
export const SNMP_get_Informs = (data) => {
  return api.create(url.SNMP_GET_INFORMS, data);
};

//====================================================
//==================== ACL ===========================
//====================================================

export const PRO_GET_ACL_DATA = (data) => {
  return api.create(url.PRO_GET_ACL_URL, data);
};
export const PRO_ADD_ACL = (data) => {
  return api.create(url.PRO_ADD_ACL_RULE_URL, data);
};
export const pro_get_acl_rule = (data) => {
  return api.create(url.PRO_GET_ACL_RULE_URL, data);
};
export const pro_get_acl_stats = (data) => {
  return api.create(url.PRO_GET_ACL_STATS_URL, data);
};
export const pro_delete_acl_rule = (data) => {
  return api.delete(url.PRO_DELETE_ACL_RULE_URL, { data });
};

export const pro_update_acl_rule = (data) => {
  return api.create(url.PRO_UPDATE_ACL_RULE_URL, data);
};

//====================================================
//==================== Action ===========================
//====================================================
export const pro_get_action_list = (data) => {
  return api.create(url.PRO_GET_ACTION_URL, data);
};
export const pro_get_action_by_id = (data) => {
  return api.create(url.PRO_GET_ACTION_BY_ID_URL, data);
};
export const pro_create_action_list = (data) => {
  return api.create(url.PRO_POST_ACTION_URL, data);
};
export const pro_update_action_list = (data) => {
  return api.create(url.PRO_POST_ACTION_URL, data);
};
export const pro_delete_action_list = (data) => {
  return api.delete(url.PRO_DELETE_ACTION_URL, data);
};
//====================================================
//==================== Group ===========================
//====================================================
export const pro_get_group_list = (data) => {
  return api.create(url.PRO_GET_GROUP_URL, data);
};
export const pro_get_acl_rule_by_id = (data) => {
  return api.create(url.GET_ACL_GROUP_RULE, data);
};
export const pro_get_group_rule_list = (data) => {
  return api.create(url.GET_ACL_GROUP_RULE_LIST, data);
};

export const pro_get_group_priority_lists = (data) => {
  return api.create(url.GET_ACL_GROUP_PRIORITY_LIST, data);
};

export const pro_get_rule2action_list = (data) => {
  return api.create(url.PRO_GET_RULE2ACTION_URL, data);
};

//====================================================
//==================== Ingress Config ===========================
//====================================================
export const pro_get_ingress_config_list = (data) => {
  return api.create(url.GET_INGRESS_GROUP_CONFIG_DATA, data);
};
export const pro_get_ingress_config_id = (data) => {
  return api.create(url.GET_INGRESS_GROUP_CONFIG_DATA_ID, data);
};
export const pro_get_ingress_stats_list = (data) => {
  return api.create(url.GET_INGRESS_GROUP_STATS_DATA, data);
};

export const pro_clearAclStats = (data) => {
  return api.create(url.PRO_CLEAR_ACL_STATS_URL, data);
};