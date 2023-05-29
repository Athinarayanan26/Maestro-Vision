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
