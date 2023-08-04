import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
  GET_SYSLOG_DATA_FAIL,
  GET_SYSLOG_DATA_SUCCESS,
  GET_ALARM_EVENTS_DATA_FAIL,
  GET_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_ALARM_EVENTS_DATA_FAIL,
  DELETE_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_PARTICULAR_ALARMS_EVENTS_DATA,
  DELETE_PARTICULAR_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_PARTICULAR_ALARM_EVENTS_DATA_FAIL,
  POST_ALARM_EVENTS_DATA,
  POST_ALARM_EVENTS_DATA_FAIL,
  POST_ALARM_EVENTS_DATA_SUCCESS
} from "./actionTypes";

const INIT_STATE = {
  getAlarmsData: [],
  getSysLogData: [],
  getAlarmsEventsData: [],
  deleteAlarmsEventsData: [],
  deleteParticularAlarmData: [],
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

    case GET_ALARM_EVENTS_DATA_SUCCESS:
      return {
        ...state,
        getAlarmsEventsData: action.payload,
      };

    case GET_ALARM_EVENTS_DATA_FAIL:
      return {
        ...state,
        getAlarmsEventsData: action.payload,
      };

    case POST_ALARM_EVENTS_DATA_SUCCESS:
      console.log(action);
      return {
        ...state,
        postalarmsdata: action.payload,
      };

    case POST_ALARM_EVENTS_DATA_FAIL:
      console.log(action);
      return {
        ...state,
        error: action.payload,
      };

    case DELETE_ALARM_EVENTS_DATA_SUCCESS:
      return {
        ...state,
        deleteAlarmsEventsData: action.payload,
      };

    case DELETE_ALARM_EVENTS_DATA_FAIL:
      console.log(action);
      return {
        ...state,
        error: action.payload,
      };


    case DELETE_PARTICULAR_ALARM_EVENTS_DATA_SUCCESS:
      console.log(action)
      return {
        ...state,
        deleteParticularAlarmData: action.payload,
      };

    case DELETE_PARTICULAR_ALARM_EVENTS_DATA_FAIL:
      console.log(action);
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default TopologyLogsData;
