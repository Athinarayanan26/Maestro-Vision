import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
  GET_ALARMS_DATA,
  GET_SYSLOG_DATA,
  GET_SYSLOG_DATA_FAIL,
  GET_SYSLOG_DATA_SUCCESS,
  GET_ALARM_EVENTS_DATA,
  GET_ALARM_EVENTS_DATA_FAIL,
  GET_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_ALARMS_EVENTS_DATA,
  DELETE_ALARM_EVENTS_DATA_FAIL,
  DELETE_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_ALL_ALARMS_EVENTS_DATA,
  DELETE_ALL_ALARM_EVENTS_DATA_FAIL,
  DELETE_ALL_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_PARTICULAR_ALARMS_EVENTS_DATA,
  DELETE_PARTICULAR_ALARM_EVENTS_DATA_FAIL,
  DELETE_PARTICULAR_ALARM_EVENTS_DATA_SUCCESS,
  DELETE_SELECTED_ALARMS_EVENTS_DATA,
  DELETE_SELECTED_ALARM_EVENTS_DATA_FAIL,
  DELETE_SELECTED_ALARM_EVENTS_DATA_SUCCESS,
  POST_ALARM_EVENTS_DATA,
  POST_ALARM_EVENTS_DATA_FAIL,
  POST_ALARM_EVENTS_DATA_SUCCESS
} from "./actionTypes";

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


//DEVICE ALARMS 
export const getalarmeventdatasuccess = (data) => ({

  type: GET_ALARM_EVENTS_DATA_SUCCESS,
  payload: data,
});

export const getalarmeventdatafail = (error) => ({
  type: GET_ALARM_EVENTS_DATA_FAIL,
  payload: error,
});

export const getalarmeventdata = () => {
  return {
    type: GET_ALARM_EVENTS_DATA
  }
};

export const postalarmeventdatasuccess = (data) => ({

  type: POST_ALARM_EVENTS_DATA_SUCCESS,
  payload: data,
});

export const postalarmeventdatafail = (error) => ({
  type: POST_ALARM_EVENTS_DATA_FAIL,
  payload: error,
});

export const postalarmeventdata = (pageNo) => {
  console.log(pageNo)
  return {
    type: POST_ALARM_EVENTS_DATA,
    payload: pageNo,
  }
};

export const deletealarmseventdetailsuccess = (data) => ({
  type: DELETE_ALARM_EVENTS_DATA_SUCCESS,
  payload: data,
});

export const deletealarmseventsdatafail = (error) => ({
  type: DELETE_ALARM_EVENTS_DATA_FAIL,
  payload: error,
});

export const deletealarmseventdata = (deviceIds) => {
  console.log(deviceIds)
  return {
    type: DELETE_ALARMS_EVENTS_DATA,
    payload: deviceIds,
  }
};


export const deleteallalarmseventdetailsuccess = (data) => ({
  type: DELETE_ALL_ALARM_EVENTS_DATA_SUCCESS,
  payload: data,
});

export const deleteallalarmseventsdatafail = (error) => ({
  type: DELETE_ALL_ALARM_EVENTS_DATA_FAIL,
  payload: error,
});

export const deleteallalarmseventdata = (deviceIds) => {
  console.log(deviceIds)
  return {
    type: DELETE_ALL_ALARMS_EVENTS_DATA,
    payload: deviceIds,
  }
};

export const deleteparticularalarmseventdetailsuccess = (data) => ({
  type: DELETE_PARTICULAR_ALARM_EVENTS_DATA_SUCCESS,
  payload: data,
});

export const deleteparticularalarmseventsdatafail = (error) => ({
  type: DELETE_PARTICULAR_ALARM_EVENTS_DATA_FAIL,
  payload: error,
});

export const deleteparticularalarmseventdata = (deviceIds, name) => {
  console.log(deviceIds, name)
  return {
    type: DELETE_PARTICULAR_ALARMS_EVENTS_DATA,
    payload: { deviceIds, name }
  }
};


export const deleteselectedalararmseventdetailsuccess = (data) => ({
  type: DELETE_SELECTED_ALARM_EVENTS_DATA_SUCCESS,
  payload: data,
});

export const deleteselectedalararmseventsdatafail = (error) => ({
  type: DELETE_SELECTED_ALARM_EVENTS_DATA_FAIL,
  payload: error,
});

export const deleteselectedalararmseventdata = (deviceIds) => {
  console.log(deviceIds)
  return {
    type: DELETE_SELECTED_ALARMS_EVENTS_DATA,
    payload: deviceIds,
  }
};


