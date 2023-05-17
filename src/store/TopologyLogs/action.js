import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
  GET_ALARMS_DATA,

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



