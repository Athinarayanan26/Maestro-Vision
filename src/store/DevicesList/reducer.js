import {
  GET_DEVICES_DATA_SUCCESS,
  GET_DEVICES_DATA_FAIL,
  DELETE_DEVICES_DATA_SUCCESS,
  DELETE_DEVICES_DATA_FAIL,
  GET_DEVICE_PROCESS_INFO_SUCCESS,
  GET_DEVICE_PROCESS_INFO_FAIL,
  GET_DEVICE_PROCESS_INFO,
  GET_DEVICE_SYSTEM_INFO_SUCCESS,
  GET_DEVICE_SYSTEM_INFO_FAIL,
  GET_DEVICE_SYSTEM_INFO,
  GET_DEVICE_STATS_INFO_SUCCESS,
  GET_DEVICE_STATS_INFO_FAIL,
  GET_DEVICE_STATS_INFO,
  DELETE_DEVICE_STATS_INFO_INIT,
  DELETE_DEVICE_STATS_INFO_SUCCESS,
  DELETE_DEVICE_STATS_INFO_FAIL,
  DELETE_DEVICE_STATS_INFO,
  SET_DEVICE_HISTORICAL_INFO_SUCCESS,
  SET_DEVICE_HISTORICAL_INFO_FAIL,
  SET_DEVICE_HISTORICAL_INFO,
  GET_DEVICE_CUSTUM_GRAPH_LIST_SUCCESS,
  GET_DEVICE_CUSTUM_GRAPH_LIST_FAIL,
  GET_DEVICE_CUSTUM_GRAPH_LIST,
  CREATE_CUSTUM_FIELD_BY_OID_FAIL,
  CREATE_CUSTUM_FIELD_BY_OID_INIT,
  CREATE_CUSTUM_FIELD_BY_OID_SUCCESS,
  CREATE_CUSTUM_FIELD_BY_OID_INFO,
  GET_OID_LIST_SUCCESS,
  GET_OID_LIST_FAIL,
  GET_OID_LIST,
  DELETE_OID_LIST_INIT,
  DELETE_OID_LIST_SUCCESS,
  DELETE_OID_LIST_FAIL,
  DELETE_OID_LIST,
  SET_DEVICE_POLLING_INTERVAL_FAIL,
  SET_DEVICE_POLLING_INTERVAL_SUCCESS,
  SET_DEVICE_PROCESS_INTERVAL_FAIL,
  SET_DEVICE_PROCESS_INTERVAL_SUCCESS,
  UPDATE_DEVICE_SETTING_SUCCESS,
  UPDATE_DEVICE_SETTING_FAIL,
  UPDATE_DEVICE_SETTING,
  SET_DEVICE_POLLING,
  SET_DEVICE_POLLING_FAIL,
  SET_DEVICE_POLLING_SUCCESS,
  GET_DEVICE_POLLING,
  GET_DEVICE_POLLING_SUCCESS,
  GET_DEVICE_POLLING_FAIL,
  GET_DEVICE_CREDENTIALS,
  GET_DEVICE_CREDENTIALS_SUCCESS,
  GET_DEVICE_CREDENTIALS_FAIL,
  VERIFY_LICENSE,
  VERIFY_LICENSE_FAIL,
  VERIFY_LICENSE_SUCCESS,
  GET_LICENSE,
  GET_LICENSE_FAIL,
  GET_LICENSE_SUCCESS,
  REBOOT_DEVICE,
  REBOOT_DEVICE_FAIL,
  REBOOT_DEVICE_SUCCESS,
  REGISTER_DEVICE_ACTION_TYPE,
  REGISTER_DEVICE_FAIL_ACTION_TYPE,
  REGISTER_DEVICE_SUCCESS_ACTION_TYPE,
  SYSLOG_DEVICE_ACTION_TYPE,
  SYSLOG_DEVICE_FAIL_ACTION_TYPE,
  SYSLOG_DEVICE_SUCCESS_ACTION_TYPE,
  SET_LICENSE,
  SET_LICENSE_FAIL,
  SET_LICENSE_SUCCESS,
  
  DELETE_LICENSE,
  DELETE_LICENSE_FAIL,
  DELETE_LICENSE_SUCCESS,
  DELETE_ADDONLICENSE,
  DELETE_ADDONLICENSE_FAIL,
  DELETE_ADDONLICENSE_SUCCESS,
  ADDON_LICENSE_SUCCESS,
  ADDON_LICENSE_FAIL,
  GET_LICENSE_LIST_FAIL,
  GET_LICENSE_LIST_SUCCESS,
} from "./actionTypes";

const INIT_STATE = {
  getDevicesData: [],
  deleteDevicesData: [],
  deviceprocessdata: [],
  devicesystemdata: [],
  devicestatsdata: [],
  setDeviceHistoricalInfo: [],
  DeviceCustumList: [],
  createCustumField: [],
  OidList: [],
  deleteOidList: [],
  DeviceCustumList: [],
  devicePollingInterval: 0,
  deviceProcessInterval: 0,
  deviceSettingInfo: {},
  devicePolling: {},
  deviceCredentials: {},
  LicenseKeyStatus: {},
  rebootDevice: {},
  registerDevice: [],
  syslogDeviceip: [],
  setlicensedata: [],
  deletelicensedata: [],
  deleteaddonlicensedata: [],
  getlicenselistdata: [],
  addonlicensedata: [],
  deleteinterfacetraffic: [],
};

const DevicesListData = (state = INIT_STATE, action) => {
  // DEVICES LIST VIEW
  switch (action.type) {
    // GET devices data
    case GET_DEVICES_DATA_SUCCESS:
      return {
        ...state,
        getDevicesData: action.payload,
      };

    case GET_DEVICES_DATA_FAIL:
      return {
        ...state,
        getDevicesData: action.payload,
      };

    // DELETE devices data
    case DELETE_DEVICES_DATA_SUCCESS:
      return {
        ...state,
        deleteDevicesData: action.payload,
      };

    case DELETE_DEVICES_DATA_FAIL:
      return {
        ...state,
        deleteDevicesData: action.payload,
      };

    // DELETE devices data
    case UPDATE_DEVICE_SETTING_SUCCESS:
      return {
        ...state,
        deviceSettingInfo: action.payload,
      };

    case UPDATE_DEVICE_SETTING_FAIL:
      return {
        ...state,
        deviceSettingInfo: action.payload,
      };

    case UPDATE_DEVICE_SETTING:
      return {
        ...state,
        deviceSettingInfo: action.payload,
      };

    // get device process data
    case GET_DEVICE_PROCESS_INFO_SUCCESS:
      return {
        ...state,
        deviceprocessdata: action.payload,
      };

    case GET_DEVICE_PROCESS_INFO_FAIL:
      return {
        ...state,
        deviceprocessdata: action.payload,
      };

    // get device system data
    case GET_DEVICE_SYSTEM_INFO_SUCCESS:
      return {
        ...state,
        devicesystemdata: action.payload,
      };

    case GET_DEVICE_SYSTEM_INFO_FAIL:
      return {
        ...state,
        devicesystemdata: action.payload,
      };

    // get device stats data
    case GET_DEVICE_STATS_INFO_SUCCESS:
      return {
        ...state,
        devicestatsdata: action.payload,
      };

    case GET_DEVICE_STATS_INFO_FAIL:
      return {
        ...state,
        devicestatsdata: action.payload,
      };

    // delete device stats data
    case DELETE_DEVICE_STATS_INFO_INIT:
      return {
        ...state,
        systemtrafficLoading: true,
      };
    case DELETE_DEVICE_STATS_INFO_SUCCESS:
      return {
        ...state,
        systemtrafficLoading: false,
        deleteinterfacetraffic: action.payload,
      };

    case DELETE_DEVICE_STATS_INFO_FAIL:
      return {
        ...state,
        systemtrafficLoading: false,
        deleteinterfacetraffic: action.payload,
      };

    // Set device Historical Info
    case SET_DEVICE_HISTORICAL_INFO_SUCCESS:
      return {
        ...state,
        setDeviceHistoricalInfo: action.payload,
      };

    case SET_DEVICE_HISTORICAL_INFO_FAIL:
      return {
        ...state,
        setDeviceHistoricalInfo: action.payload,
      };

    // get device stats data
    case GET_DEVICE_CUSTUM_GRAPH_LIST_SUCCESS:
      return {
        ...state,
        DeviceCustumList: action.payload,
      };

    case GET_DEVICE_CUSTUM_GRAPH_LIST_FAIL:
      return {
        ...state,
        DeviceCustumList: action.payload,
      };

    // Create Custum Field by OID   
    case CREATE_CUSTUM_FIELD_BY_OID_INIT:
      return {
        ...state,
        createCustumFieldLoading: true,
      };
    case CREATE_CUSTUM_FIELD_BY_OID_SUCCESS:
      return {
        ...state,
        createCustumFieldLoading: false,
        createCustumField: action.payload,
      };

    case CREATE_CUSTUM_FIELD_BY_OID_FAIL:
      return {
        ...state,
        createCustumFieldLoading: false,
        createCustumField: action.payload,
      };

    // get Oid List
    case GET_OID_LIST_SUCCESS:
      return {
        ...state,
        OidList: action.payload,
      };

    case GET_OID_LIST_FAIL:
      return {
        ...state,
        OidList: action.payload,
      };


    // DELETE Oid data
    case DELETE_OID_LIST_INIT:
      return {
        ...state,
        createCustumFieldLoading: true,
        deleteOidList: true,
      };
    case DELETE_OID_LIST_SUCCESS:
      return {
        ...state,
        createCustumFieldLoading: false,
        deleteOidList: action.payload,
      };

    case DELETE_OID_LIST_FAIL:
      return {
        ...state,
        createCustumFieldLoading: false,
        deleteOidList: action.payload,
      };





    // Set Device Polling Interval
    case SET_DEVICE_POLLING_INTERVAL_SUCCESS:
      return {
        ...state,
        devicePollingInterval: action.payload,
      };

    case SET_DEVICE_POLLING_INTERVAL_FAIL:
      return {
        ...state,
        devicePollingInterval: action.payload,
      };

    // Set Device Process Interval
    case SET_DEVICE_PROCESS_INTERVAL_SUCCESS:
      return {
        ...state,
        deviceProcessInterval: action.payload,
      };

    case SET_DEVICE_PROCESS_INTERVAL_FAIL:
      return {
        ...state,
        deviceProcessInterval: action.payload,
      };

    // Set Device Polling
    case SET_DEVICE_POLLING_SUCCESS:
      return {
        ...state,
        devicePolling: action.payload,
      };

    case SET_DEVICE_POLLING_FAIL:
      return {
        ...state,
        devicePolling: action.payload,
      };

    // Get Device Polling
    case GET_DEVICE_POLLING_SUCCESS:
      return {
        ...state,
        devicePolling: action.payload,
      };

    case GET_DEVICE_POLLING_FAIL:
      return {
        ...state,
        devicePolling: action.payload,
      };

    // Get Device Credentials
    case GET_DEVICE_CREDENTIALS_SUCCESS:
      return {
        ...state,
        deviceCredentials: action.payload,
      };

    case GET_DEVICE_CREDENTIALS_FAIL:
      return {
        ...state,
        deviceCredentials: action.payload,
      };



    // get device License key
    case GET_LICENSE_LIST_SUCCESS:
      return {
        ...state,
        getlicenselistdata: action.payload,
      };

    case GET_LICENSE_LIST_FAIL:
      return {
        ...state,
        getlicenselistdata: action.payload,
      };
    // Verify device License key
    case VERIFY_LICENSE_SUCCESS:
      return {
        ...state,
        LicenseKeyStatus: action.payload,
      };

    case VERIFY_LICENSE_FAIL:
      return {
        ...state,
        LicenseKeyStatus: action.payload,
      };
    // Set device License key
    case SET_LICENSE_SUCCESS:
      return {
        ...state,
        setlicensedata: action.payload,
      };

    case SET_LICENSE_FAIL:
      return {
        ...state,
        setlicensedata: action.payload,
      };
    // delete device License key
    case DELETE_LICENSE_SUCCESS:
      return {
        ...state,
        deletelicensedata: action.payload,
      };

    case DELETE_LICENSE_FAIL:
      return {
        ...state,
        deletelicensedata: action.payload,
      };

    // delete device AddonLicense key
    case DELETE_ADDONLICENSE_SUCCESS:
      return {
        ...state,
        deleteaddonlicensedata: action.payload,
      };

    case DELETE_ADDONLICENSE_FAIL:
      return {
        ...state,
        deleteaddonlicensedata: action.payload,
      };
    // Add on License key
    case ADDON_LICENSE_SUCCESS:
      return {
        ...state,
        addonlicensedata: action.payload,
      };

    case ADDON_LICENSE_FAIL:
      return {
        ...state,
        addonlicensedata: action.payload,
      };

    // Reboot Device
    case REBOOT_DEVICE_SUCCESS:
      return {
        ...state,
        rebootDevice: action.payload,
      };

    case REBOOT_DEVICE_FAIL:
      return {
        ...state,
        rebootDevice: action.payload,
      };

    // Register Device
    case REGISTER_DEVICE_SUCCESS_ACTION_TYPE:
      return {
        ...state,
        registerDevice: action.payload,
      };

    case REGISTER_DEVICE_FAIL_ACTION_TYPE:
      return {
        ...state,
        registerDevice: action.payload,
      };

    //Syslog Device IP
    case SYSLOG_DEVICE_SUCCESS_ACTION_TYPE:
      return {
        ...state,
        syslogDeviceip: action.payload,
      };

    case SYSLOG_DEVICE_FAIL_ACTION_TYPE:
      return {
        ...state,
        syslogDeviceip: action.payload,
      };

    default:
      return {
        ...state,
        systemtrafficLoading: undefined,
        createCustumFieldLoading: undefined,
      };
  }
};

export default DevicesListData;
