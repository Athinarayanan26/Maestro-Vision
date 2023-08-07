import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
  GET_SYSLOG_DATA_FAIL,
  GET_SYSLOG_DATA_SUCCESS,
  POST_ALARM_EVENTS_DATA,
  POST_ALARM_EVENTS_DATA_FAIL,
  POST_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_ALL_DEVICES_ALARMS_EVENTS,
  DELETE_ALL_DEVICES_ALARMS_EVENTS_SUCCESS,
  DELETE_ALL_DEVICES_ALARMS_EVENTS_FAIL
} from "./actionTypes";

const INIT_STATE = {
  getAlarmsData: [],
  getSysLogData: [],
  getAlarmsEventsData: [],
  deleteAlarmsEventsData: [],
  deleteParticularAlarmData: [],
  deleteAllDevicesAlarmsEventsData: [],
  postalarmsdata: []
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
      return {
        ...state,
        getSysLogData: action.payload,
      };

    case GET_SYSLOG_DATA_FAIL:
      return {
        ...state,
        getSysLogData: action.payload,
      };


    case POST_ALARM_EVENTS_DATA_SUCCESS:
      return {
        ...state,
        postalarmsdata: action.payload,
      };

    case POST_ALARM_EVENTS_DATA_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    case DELETE_ALL_DEVICES_ALARMS_EVENTS_SUCCESS:
      return {
        ...state,
        deleteAllDevicesAlarmsEventsData: action.payload
      }
    case DELETE_ALL_DEVICES_ALARMS_EVENTS_FAIL:
      return {
        ...state,
        error: action.payload
      }
    default:
      return state;
  }
};

export default TopologyLogsData;
