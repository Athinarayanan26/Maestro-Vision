import {
  // Add Maps
  ADD_MAP_SUCCESS,
  ADD_MAP_DATA,
  ADD_MAP_ERROR

} from "./actionType";

const INIT_STATE = {
  revenueData: [],
  error: {}
};


// Add Maps
const ADD_MAP_INIT_STATE = {
  mapsData: [],
  error: {}
};
export const addMapsReducers = (state = ADD_MAP_INIT_STATE, action) => {
  switch(action.type){
    case ADD_MAP_SUCCESS:
      switch (action.payload.actionType) {
        case ADD_MAP_DATA:
          return {
            ...state,
            mapsData: action.payload.data
          };
        default:
          return state;
      }
    case ADD_MAP_ERROR:
      switch (action.payload.actionType) {
        case ADD_MAP_DATA:
          return {
            ...state,
            error: action.payload.error
          };
        default:
          return state;
    }      
    default :
      return state;
  }
}