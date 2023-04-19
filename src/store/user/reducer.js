import {
    GET_USER_DATA,
    GET_USER_DATA_SUCCESS,
    GET_USER_DATA_FAIL,
    
    ADD_USER_DATA,
    ADD_USER_DATA_SUCCESS,
    ADD_USER_DATA_FAIL,
    
    UPDATE_USER_DATA,
    UPDATE_USER_DATA_SUCCESS,
    UPDATE_USER_DATA_FAIL,
    
    DELETE_USER_DATA,
    DELETE_USER_DATA_SUCCESS,
    DELETE_USER_DATA_FAIL,
} from './actionType'

const INIT_STATE = {
    usersDataList: [],
    error: {},
};

const Users = (state = INIT_STATE,action) => {
    switch (action.type) {
        case GET_USER_DATA_SUCCESS:
            return {
              ...state,
              usersDataList: action.payload,
            };
      
          case GET_USER_DATA_FAIL:
            return {
              ...state,
              error: action.payload,
            };
    }
}