import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
  GET_SYSLOG_DATA_FAIL,
  GET_SYSLOG_DATA_SUCCESS,
} from "./actionTypes";

const INIT_STATE = {
  getAlarmsData: [],
  getSysLogData: [],
};

const TopologyLogsData = (state = INIT_STATE, action) => {
  // TOPOLOGY LOGS
  switch (action.type) {
    // GET alarms data
    case GET_ALARMS_DATA_SUCCESS:
      return {
        ...state,
        getAlarmsData: action.payload,
      };

    case GET_ALARMS_DATA_FAIL:
      return {
        ...state,
        getAlarmsData: action.payload,
      };

    case GET_SYSLOG_DATA_SUCCESS:
      console.log(action)
      return {
        ...state,
        getSysLogData: action.payload,
      };

    case GET_SYSLOG_DATA_FAIL:
      return {
        ...state,
        getSysLogData: action.payload,
      };
    default:
      return state;
  }
};

export default TopologyLogsData;
