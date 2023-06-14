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
  SET_DEVICE_HISTORICAL_INFO_SUCCESS,
  SET_DEVICE_HISTORICAL_INFO_FAIL,
  SET_DEVICE_HISTORICAL_INFO, 
  GET_DEVICE_CUSTUM_GRAPH_LIST_SUCCESS,
  GET_DEVICE_CUSTUM_GRAPH_LIST_FAIL,
  GET_DEVICE_CUSTUM_GRAPH_LIST,
  CREATE_CUSTUM_FIELD_BY_OID_FAIL,
  CREATE_CUSTUM_FIELD_BY_OID_SUCCESS,
  CREATE_CUSTUM_FIELD_BY_OID_INFO,
  GET_OID_LIST_SUCCESS,
  GET_OID_LIST_FAIL,
  GET_OID_LIST,
  DELETE_OID_LIST_SUCCESS,
  DELETE_OID_LIST_FAIL,
  DELETE_OID_LIST

} from "./actionTypes";

const INIT_STATE = {
  getDevicesData: [],
  deleteDevicesData: [],
  deviceprocessdata: [],
  devicesystemdata: [],
  devicestatsdata: [],
  setDeviceHistoricalInfo: [],
  DeviceCustumList:[],
  createCustumField:[],
  OidList:[],
  deleteOidList:[]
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
  case CREATE_CUSTUM_FIELD_BY_OID_SUCCESS:
    return {
      ...state,
      createCustumField: action.payload,
    };

  case CREATE_CUSTUM_FIELD_BY_OID_FAIL:
    return {
      ...state,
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
    case DELETE_OID_LIST_SUCCESS:
      return {
        ...state,
        deleteOidList: action.payload,
      };

    case DELETE_OID_LIST_FAIL:
      return {
        ...state,
        deleteOidList: action.payload,
      };


    




    default:
      return state;
  }
};

export default DevicesListData;
