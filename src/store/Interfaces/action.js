import {
  API_RESPONSE_SUCCESS,
  API_RESPONSE_ERROR,
      //GET
  GET_MAP_INT_DATA_SUCCESS,
  GET_MAP_INT_DATA_FAIL,
  GET_MAP_INT_DATA,
  //POST
  SET_MAP_INT_DATA_SUCCESS,
  SET_MAP_INT_DATA_FAIL,
  SET_MAP_INT_DATA,
} from './actionTypes'


export const mapApiResponseSuccess = (actionType, data) => ({
    type: API_RESPONSE_SUCCESS,
    payload: { actionType, data },
  });
  // common error
  export const mapApiResponseError = (actionType, error) => ({
    type: API_RESPONSE_ERROR,
    payload: { actionType, error },
  });

// Get Map
  export const getMapInt = () => ({
    type: GET_MAP_INT_DATA,
  });
  
  export const getMapIntSuccess = mapdata => ({
    type: GET_MAP_INT_DATA_SUCCESS,
    payload: mapdata,
  });
  
  export const getMapIntFail = error => ({
    type: GET_MAP_INT_DATA_FAIL,
    payload: error,
  });

  
// Set Map
  export const setMapInt = setMapIntdata => ({
    type: SET_MAP_INT_DATA,
    payload: setMapIntdata,
  });
  
  export const setMapIntSuccess = setMapIntdata => ({
    type: SET_MAP_INT_DATA_SUCCESS,
    payload: setMapIntdata,
  });
  
  export const setMapIntFail = error => ({
    type: SET_MAP_INT_DATA_FAIL,
    payload: error,
  });