import {
  GET_DEVICES_DATA_SUCCESS,
  GET_DEVICES_DATA_FAIL,
  GET_DEVICES_DATA,
  DELETE_DEVICES_DATA_SUCCESS,
  DELETE_DEVICES_DATA_FAIL,
  DELETE_DEVICES_DATA,
  GET_DEVICE_PROCESS_INFO_SUCCESS,
  GET_DEVICE_PROCESS_INFO_FAIL,
  GET_DEVICE_PROCESS_INFO,
  GET_DEVICE_SYSTEM_INFO_SUCCESS,
  GET_DEVICE_SYSTEM_INFO_FAIL,
  GET_DEVICE_SYSTEM_INFO,
  GET_DEVICE_STATS_INFO_SUCCESS,
  GET_DEVICE_STATS_INFO_FAIL,
  GET_DEVICE_STATS_INFO,
  SET_DEVICE_HISTORICAL_INFO_SUCCESS,
  SET_DEVICE_HISTORICAL_INFO_FAIL,
  SET_DEVICE_HISTORICAL_INFO,
  GET_DEVICE_CUSTUM_GRAPH_LIST,
  GET_DEVICE_CUSTUM_GRAPH_LIST_FAIL,
  GET_DEVICE_CUSTUM_GRAPH_LIST_SUCCESS,
  CREATE_CUSTUM_FIELD_BY_OID_SUCCESS,
  CREATE_CUSTUM_FIELD_BY_OID_FAIL,
  CREATE_CUSTUM_FIELD_BY_OID_INFO,
  GET_OID_LIST_SUCCESS,
  GET_OID_LIST_FAIL,
  GET_OID_LIST,
  DELETE_OID_LIST_SUCCESS,
  DELETE_OID_LIST_FAIL,
  DELETE_OID_LIST

} from "./actionTypes";

// GET

// DEVICES LIST
export const getDevicesDataSuccess = (data) => ({
  type: GET_DEVICES_DATA_SUCCESS,
  payload: data,
});

export const getDevicesDataFail = (error) => ({
  type: GET_DEVICES_DATA_FAIL,
  payload: error,
});

export const getDevicesData = () => {
  return {
    type: GET_DEVICES_DATA,
  };
};

// DELETE

// DEVICES LIST
export const deleteDevicesDataSuccess = (deviceIds) => ({
  type: DELETE_DEVICES_DATA_SUCCESS,
  payload: deviceIds,
});

export const deleteDevicesDataFail = (error) => ({
  type: DELETE_DEVICES_DATA_FAIL,
  payload: error,
});

export const deleteDevicesData = (deviceIds) => {
  return {
    type: DELETE_DEVICES_DATA,
    payload: deviceIds,
  };
};

// Get Device Process Info

export const getDeviceProcessInfoSuccess = (data) => ({
  type: GET_DEVICE_PROCESS_INFO_SUCCESS,
  payload: data,
});

export const getDeviceProcessInfoFail = (error) => ({
  type: GET_DEVICE_PROCESS_INFO_FAIL,
  payload: error,
});

export const getDeviceProcessInfoAction = (deviceid, filterby) => {
  return {
    type: GET_DEVICE_PROCESS_INFO,
    payload: { deviceid, filterby },
  };
};

// Get Device System Info

export const getDeviceSystemInfoSuccess = (data) => ({
  type: GET_DEVICE_SYSTEM_INFO_SUCCESS,
  payload: data,
});

export const getDeviceSystemInfoFail = (error) => ({
  type: GET_DEVICE_SYSTEM_INFO_FAIL,
  payload: error,
});

export const getDeviceSystemInfoAction = (deviceid) => {
  return {
    type: GET_DEVICE_SYSTEM_INFO,
    payload: deviceid,
  };
};

// Get Device Stats Info

export const getDeviceStatsInfoSuccess = (data) => ({
  type: GET_DEVICE_STATS_INFO_SUCCESS,
  payload: data,
});

export const getDeviceStatsInfoFail = (error) => ({
  type: GET_DEVICE_STATS_INFO_FAIL,
  payload: error,
});

export const getDeviceStatsInfoAction = (deviceid) => {
  return {
    type: GET_DEVICE_STATS_INFO,
    payload: deviceid,
  };
};

// Set Device Historical Info

export const setDeviceHistoricalInfoSuccess = (data) => ({
  type: SET_DEVICE_HISTORICAL_INFO_SUCCESS,
  payload: data,
});

export const setDeviceHistoricalInfoFail = (error) => ({
  type: SET_DEVICE_HISTORICAL_INFO_FAIL,
  payload: error,
});

export const setDeviceHistoricalInfo = (data) => {
  return {
    type: SET_DEVICE_HISTORICAL_INFO,
    payload: data,
  };
};

// DEVICE Custum Graph List
export const getDeviceCustumGraphListSuccess = (data) => ({
  type: GET_DEVICE_CUSTUM_GRAPH_LIST_SUCCESS,
  payload: data,
});

export const getDeviceCustumGraphListFail = (error) => ({
  type: GET_DEVICE_CUSTUM_GRAPH_LIST_FAIL,
  payload: error,
});

export const getDeviceCustumGraphList = (deviceId) => {
  return {
    type: GET_DEVICE_CUSTUM_GRAPH_LIST,
    payload: deviceId
  };
};

// Set Device Custum  Name and OID

export const createCustumFieldSuccess = (data) => ({
  type: CREATE_CUSTUM_FIELD_BY_OID_SUCCESS,
  payload: data,
});

export const createCustumFieldFail = (error) => ({
  type: CREATE_CUSTUM_FIELD_BY_OID_FAIL,
  payload: error,
});

export const createCustumField = (data) => {
  return {
    type: CREATE_CUSTUM_FIELD_BY_OID_INFO,
    payload: data,
  };
};



// Get OID list

export const getOidListSuccess = (data) => ({
  type: GET_OID_LIST_SUCCESS,
  payload: data,
});

export const getOidListFail = (error) => ({
  type: GET_OID_LIST_FAIL,
  payload: error,
});

export const getOidList = (deviceid) => {
  return {
    type: GET_OID_LIST,
    payload: deviceid,
  };
};

// Delete Oid LIST
export const deleteOidListDataSuccess = (data) => ({
  type:DELETE_OID_LIST_SUCCESS ,
  payload: data,
});

export const deleteOidListDataFail = (error) => ({
  type: DELETE_OID_LIST_FAIL,
  payload: error,
});

export const deleteOidListData = (data) => {
  return {
    type: DELETE_OID_LIST,
    payload: data,
  };
};

