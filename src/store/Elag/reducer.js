import {
    GET_ELAG_CONFIG_SUCCESS,
    GET_ELAG_CONFIG_FAIL,
    GET_ELAG_CONFIG_DATA,
    SET_ELAG_CONFIG_SUCCESS,
    SET_ELAG_CONFIG_FAIL,
    SET_ELAG_CONFIG_DATA,
    DELETE_ELAG_CONFIG_SUCCESS,
    DELETE_ELAG_CONFIG_FAIL,
    DELETE_ELAG_CONFIG_DATA,
    GET_ELAG_STAT_SUCCESS,
    GET_ELAG_STAT_FAIL,
    GET_ELAG_STAT_DATA,
    CLEAR_ELAG_STAT_SUCCESS,
    CLEAR_ELAG_STAT_FAIL,
    CLEAR_ELAG_STAT_DATA,
} from './actionTypes';

const initialState = {
    elagConfigGet: null,
    elagConfigGetLoading: false,
    elagConfigGetError: null,
    elagConfigGetSuccess: false,

    elagConfigSet: null,
    elagConfigSetLoading: false,
    elagConfigSetError: null,
    elagConfigSetSuccess: false,

    elagConfigDelete: null,
    elagConfigDeleteLoading: false,
    elagConfigDeleteError: null,
    elagConfigDeleteSuccess: false,

    elagStatGet: null,
    elagStatGetLoading: false,
    elagStatGetError: null,
    elagStatGetSuccess: false,

    elagStatClear: null,
    elagStatClearLoading: false,
    elagStatClearError: null,
    elagStatClearSuccess: false,
};


export default function elagReducer(state = initialState, action) {
    switch (action.type) {
        // Get Elag Config
        case GET_ELAG_CONFIG_DATA:
            return {
                ...state,
                elagConfigGetLoading: true,
                elagConfigGetSuccess: false,
            };
        case GET_ELAG_CONFIG_SUCCESS:
            return {
                ...state,
                elagConfigGetLoading: false,
                elagConfigGetSuccess: true,
                elagConfigGet: action.payload,
            };
        case GET_ELAG_CONFIG_FAIL:
            return {
                ...state,
                elagConfigGetLoading: false,
                elagConfigGetError: action.payload,
                elagConfigGetSuccess: false,
            };
        case SET_ELAG_CONFIG_SUCCESS:
            return {
                ...state,
                elagConfigSetSuccess: true,
                elagConfigSetLoading: false,
                elagConfigSet: action.payload,  

            };
        case SET_ELAG_CONFIG_FAIL:
            return {
                ...state,
                elagConfigSetLoading: false,
                elagConfigSetSuccess: false,
                elagConfigSetError: action.payload,
            };
        case SET_ELAG_CONFIG_DATA:
            return {
                ...state,
                elagConfigSetLoading: true,
                elagConfigSetSuccess: false,
            };
        default:
            return state;
    }
}

