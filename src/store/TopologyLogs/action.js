import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
  GET_ALARMS_DATA,
  GET_SYSLOG_DATA,
  GET_SYSLOG_DATA_FAIL,
  GET_SYSLOG_DATA_SUCCESS,
} from "./actionTypes";

// Topology Logs


// GET

// ALARAMS
export const getAlarmsDataSuccess = (data) => ({
  type: GET_ALARMS_DATA_SUCCESS,
  payload: data,
});

export const getAlarmsDataFail = (error) => ({
  type: GET_ALARMS_DATA_FAIL,
  payload: error,
});

export const getAlarmsData = () => {
  return {
    type: GET_ALARMS_DATA,
  }
}

//SYSLOGS
export const getsyslogdatasuccess = (data) => ({
  type: GET_SYSLOG_DATA_SUCCESS,
  payload: data,
});

export const getsyslogdatafail = (error) => ({
  type: GET_SYSLOG_DATA_FAIL,
  payload: error,
});

export const getsyslogData = () => {
  return {
    type: GET_SYSLOG_DATA,
  }
}

