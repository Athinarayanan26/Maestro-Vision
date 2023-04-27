import {
  GET_DEVICES_DATA_SUCCESS,
  GET_DEVICES_DATA_FAIL
} from "./actionTypes";

const INIT_STATE = {
  getDevicesData: [],
};

const DevicesListData = (state = INIT_STATE, action) => {
  // DEVICES LIST VIEW
  switch (action.type) {
    // GET devices data
    case GET_DEVICES_DATA_SUCCESS:
      console.log("success", action.payload)
      return {
        ...state,
        getDevicesData: action.payload,
      };

    case GET_DEVICES_DATA_FAIL:
      return {
        ...state,
        getDevicesData: action.payload,
      };
    
    default:
      return state;
  }
};

export default DevicesListData;