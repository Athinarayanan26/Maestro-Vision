import {
  GET_ALARMS_DATA_SUCCESS,
  GET_ALARMS_DATA_FAIL,
} from "./actionTypes";

const INIT_STATE = {
  getAlarmsData: [],
};

const TopologyLogsData = (state = INIT_STATE, action) => {
  // TOPOLOGY LOGS
  switch (action.type) {
    // GET alarms data
    case GET_ALARMS_DATA_SUCCESS:
      console.log("success", action.payload)
      return {
        ...state,
        getAlarmsData: action.payload,
      };

    case GET_ALARMS_DATA_FAIL:
      return {
        ...state,
        getAlarmsData: action.payload,
      };

    default:
      return state;
  }
};

export default TopologyLogsData;
