import {
    GET_SNMP_CONF_BY_DEVICEID_SUCCESS,
    GET_SNMP_CONF_BY_DEVICEID_FAIL,
    GET_SNMP_USERS_BY_DEVICEID_SUCCESS,
    GET_SNMP_USERS_BY_DEVICEID_FAIL,
    GET_SNMP_INFORMS_BY_DEVICEID_SUCCESS,
    GET_SNMP_INFORMS_BY_DEVICEID_FAIL,
} from "./actionTypes";

const INIT_STATE = {
    snmpConfData: [],
    snmpINFORMSdata: [],
    snmpUSERSdata: []
}

const SNMP_Reducer = (state = INIT_STATE , action) => {
switch(action.type) {
    case GET_SNMP_CONF_BY_DEVICEID_SUCCESS:
        return {
            ...state,
            snmpConfData:action.payload,
        };
    case GET_SNMP_CONF_BY_DEVICEID_FAIL:
        return {
            ...state,
            error : action.payload,
        };
    case GET_SNMP_USERS_BY_DEVICEID_SUCCESS:
        return {
            ...state,
            snmpUSERSdata: action.payload,
        }
    case GET_SNMP_USERS_BY_DEVICEID_FAIL:
        return {
            ...state,
            error:action.payload,
        }
    case GET_SNMP_INFORMS_BY_DEVICEID_SUCCESS:
        return {
            ...state,
            snmpINFORMSdata:action.payload,
        }
    case GET_SNMP_INFORMS_BY_DEVICEID_FAIL:
        return {
            ...state,
            error:action.payload
        }
    default:
        return state;
}
};

export default SNMP_Reducer;