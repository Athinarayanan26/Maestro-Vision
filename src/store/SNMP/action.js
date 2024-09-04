import {
    GET_SNMP_CONF_BY_DEVICEID_SUCCESS,
    GET_SNMP_CONF_BY_DEVICEID_FAIL,
    GET_SNMP_CONF_BY_DEVICEID,
    GET_SNMP_INFORMS_BY_DEVICEID_SUCCESS,
    GET_SNMP_INFORMS_BY_DEVICEID_FAIL,
    GET_SNMP_INFORMS_BY_DEVICEID
} from './actionTypes';

export const getSNMPConfByDeviceIDSuccess = (data) => ({
    type : GET_SNMP_CONF_BY_DEVICEID_SUCCESS,
    payload: data,
});

export const getSNMPConfByDeviceIDFail = (error) => ({
    type : GET_SNMP_CONF_BY_DEVICEID_FAIL,
    payload : error
})

export const getSNMPConfByDeviceID = (data) => ({
    type : GET_SNMP_CONF_BY_DEVICEID,
    payload:data
})

export const getSNMPINFORMSByDeviceIDSuccess = (data) => ({
    type : GET_SNMP_INFORMS_BY_DEVICEID_SUCCESS,
    payload : data
})

export const getSNMPINFORMSByDeviceIDFail = (error) => ({
    type : GET_SNMP_INFORMS_BY_DEVICEID_FAIL,
    payload : error
})

export const getSNMPINFORMSByDeviceID = (data) => ({
    type : GET_SNMP_INFORMS_BY_DEVICEID,
    payload : data
})