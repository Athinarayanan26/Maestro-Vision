import {
    GET_INTERFACE_DATA_SUCCESS,
    GET_INTERFACE_DATA_FAIL,
    GET_INTERFACE_DATA
  } from './actionTypes'

  const INIT_STATE = {
    interfaceData:[],
  };

  const Interface_reducer = (state = INIT_STATE,action) => {
    switch(action.type){
        case GET_INTERFACE_DATA_SUCCESS:
            return{
                ...state,
                interfaceData:action.payload,
            };
        case GET_INTERFACE_DATA_FAIL:
            return{
                ...state,
                error: action.payload,
            };
        default:
            return state;    
    }
  }

  export default Interface_reducer;