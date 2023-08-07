import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { DELETE_ALL_DEVICES_ALARMS_EVENTS, GET_ALARMS_DATA, GET_SYSLOG_DATA, POST_ALARM_EVENTS_DATA } from "./actionTypes";
import { getAlarmsDataSuccess, getAlarmsDataFail, getsyslogdatasuccess, getsyslogdatafail, deletealldevicesalarmseventsfail, deletealldevicesalarmseventssuccess, postalarmeventdatafail, postalarmeventdatasuccess } from "./action";

import { getAlarmsData, getSysLogData, PostAlarmEventsHeper, DeleteAllDeviceAlarmsHelper } from "../../helpers/backend_helper";

// TOPOLOGY LOGS CONFIGURATION

function* fetchAlarmsData() {
  try {
    const response = yield call(getAlarmsData);
    yield put(getAlarmsDataSuccess(response));
  } catch (error) {
    yield put(getAlarmsDataFail(error));
  }
}

function* fetchSysLogData() {
  try {
    const response = yield call(getSysLogData);

    yield put(getsyslogdatasuccess(response));
  } catch (error) {
    yield put(getsyslogdatafail(error));
  }
}


function* PostAlarmSaga(pageNo) {
  console.log(pageNo)
  try {
    const response = yield call(PostAlarmEventsHeper, pageNo);
    console.log(response)
    yield put(postalarmeventdatasuccess(response));
  } catch (error) {
    yield put(postalarmeventdatafail(error));
  }
}

function* DeleteAllDevicesAlarmsEventsSaga() {
  try {
    const response = yield call(DeleteAllDeviceAlarmsHelper);
    console.log(response)
    yield put(deletealldevicesalarmseventssuccess(response));
  } catch (error) {
    yield put(deletealldevicesalarmseventsfail(error));
  }
}



export function* watchAlarmsData() {
  yield takeEvery(GET_ALARMS_DATA, fetchAlarmsData);
}

export function* watchSysLogData() {
  yield takeEvery(GET_SYSLOG_DATA, fetchSysLogData);
}

export function* watchpostalarmseventdata() {
  yield takeEvery(POST_ALARM_EVENTS_DATA, PostAlarmSaga)
}

export function* watchdeleteAllDevicesAllAlarmsEvents() {
  yield takeEvery(DELETE_ALL_DEVICES_ALARMS_EVENTS, DeleteAllDevicesAlarmsEventsSaga);
}


function* getAlarmSaga() {
  yield all([fork(watchAlarmsData)]);
  yield all([fork(watchSysLogData)]);
  yield all([fork(watchpostalarmseventdata)]);
  yield all([fork(watchdeleteAllDevicesAllAlarmsEvents)]);
}

export default getAlarmSaga;