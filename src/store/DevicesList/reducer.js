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
} from "./actionTypes";

const INIT_STATE = {
  getDevicesData: [],
  deleteDevicesData: [],
  deviceprocessdata: [],
  devicesystemdata: [],
  devicestatsdata: [],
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

    default:
      return state;
  }
};

export default DevicesListData;
