import {
    API_RESPONSE_SUCCESS,
    API_RESPONSE_ERROR,
        //GET
    GET_MAP_INT_DATA_SUCCESS,
    GET_MAP_INT_DATA_FAIL,
    //POST
    SET_MAP_INT_DATA_SUCCESS,
    SET_MAP_INT_DATA_FAIL,
  } from './actionTypes'

  const INIT_STATE = {
    AllMapData: [],
    error: {},
  };

const Interfaces_reducer = (state = INIT_STATE,action) => {
    switch(action.type){
        case GET_MAP_INT_DATA_SUCCESS:
        return{
            ...state,
            AllMapData: action.payload,
            isMapLoaded: true
        }
        case GET_MAP_INT_DATA_FAIL:
        return{
            ...state,
            error: action.payload,
            isMapLoaded: false
        }
        default:
            return{...state};
    }
};

export default Interfaces_reducer;
