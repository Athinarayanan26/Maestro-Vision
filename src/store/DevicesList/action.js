import {
  GET_DEVICES_DATA_SUCCESS,
  GET_DEVICES_DATA_FAIL,
  GET_DEVICES_DATA,
  DELETE_DEVICES_DATA_SUCCESS,
  DELETE_DEVICES_DATA_FAIL,
  DELETE_DEVICES_DATA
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
    payload: deviceIds
  };
};