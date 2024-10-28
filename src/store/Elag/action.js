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

export const getElagConfig = (deviceId) => ({
    type: GET_ELAG_CONFIG_DATA,
    payload: deviceId
});

export const getElagConfigSuccess = (data) => ({
    type: GET_ELAG_CONFIG_SUCCESS,
    payload: data
});

export const getElagConfigFail = (error) => ({
    type: GET_ELAG_CONFIG_FAIL,
    payload: error
});

export const setElagConfig = (data) => ({
    type: SET_ELAG_CONFIG_DATA,
    payload: data
});

export const setElagConfigSuccess = (data) => ({
    type: SET_ELAG_CONFIG_SUCCESS,
    payload: data
});

export const setElagConfigFail = (error) => ({
    type: SET_ELAG_CONFIG_FAIL,
    payload: error
});

export const deleteElagConfig = (data) => ({
    type: DELETE_ELAG_CONFIG_DATA,
    payload: data
});

export const deleteElagConfigSuccess = (data) => ({
    type: DELETE_ELAG_CONFIG_SUCCESS,
    payload: data
});

export const deleteElagConfigFail = (error) => ({
    type: DELETE_ELAG_CONFIG_FAIL,
    payload: error
});

export const getElagStat = (deviceId) => ({
    type: GET_ELAG_STAT_DATA,
    payload: deviceId
});

export const getElagStatSuccess = (data) => ({
    type: GET_ELAG_STAT_SUCCESS,
    payload: data
});

export const getElagStatFail = (error) => ({
    type: GET_ELAG_STAT_FAIL,
    payload: error
});

export const clearElagStat = (data) => ({
    type: CLEAR_ELAG_STAT_DATA,
    payload: data
}); 

export const clearElagStatSuccess = (data) => ({
    type: CLEAR_ELAG_STAT_SUCCESS,
    payload: data
}); 

export const clearElagStatFail = (error) => ({
    type: CLEAR_ELAG_STAT_FAIL,
    payload: error
});
 
