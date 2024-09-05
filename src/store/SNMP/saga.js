import { takeEvery, put, call, fork, all } from "redux-saga/effects";

import {
    GET_SNMP_CONF_BY_DEVICEID,
    GET_SNMP_INFORMS_BY_DEVICEID,
    GET_SNMP_USERS_BY_DEVICEID
} from "./actionTypes";

import {
    getSNMPConfByDeviceIDSuccess,
    getSNMPConfByDeviceIDFail,
    getSNMPINFORMSByDeviceIDSuccess,
    getSNMPINFORMSByDeviceIDFail
} from "./action";

import { SNMP_get_Conf, SNMP_get_Informs } from "../../helpers/backend_helper";

function* fetchSNMPConfData({payload: data}) {
    try {
        const response = yield call(SNMP_get_Conf , {deviceId: data});
        yield put(getSNMPConfByDeviceIDSuccess(response));
    } catch (error) {
        yield put(getSNMPConfByDeviceIDFail(error))
    }
}

export function* watchFetchSNMPConfData() {
    yield takeEvery(GET_SNMP_CONF_BY_DEVICEID, fetchSNMPConfData);
}

function* fetchSNMPInformsData({payload: data}) {
    try {
        const response = yield call(SNMP_get_Informs, {deviceId:data});
        yield put(getSNMPINFORMSByDeviceIDSuccess(response));
    } catch (error) {
        yield put(getSNMPINFORMSByDeviceIDFail(error))
    }
}
export function* watchonGetSNMPInforms() {
    yield takeEvery(GET_SNMP_INFORMS_BY_DEVICEID, fetchSNMPInformsData)
}
function* getSNMPSaga() {
    yield all([fork(watchFetchSNMPConfData)]);
    yield all([fork(watchonGetSNMPInforms)]);
}

export default getSNMPSaga;