import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { DELETE_ALL_DEVICES_ALARMS_EVENTS, GET_ALARMS_DATA, GET_SYSLOG_DATA, POST_ALARM_EVENTS_DATA, POST_ALARM_EVENTS_DEVICE_DATA, GET_ALARMS_EVENT_DATA_ACTION } from "./actionTypes";
import { getAlarmsDataSuccess, getAlarmsDataFail, getsyslogdatasuccess, getsyslogdatafail, deletealldevicesalarmseventsfail, deletealldevicesalarmseventssuccess, postalarmeventdatafail, postalarmeventdatasuccess, postdevicealarmeventdatafail, postdevicealarmeventdatasuccess, getAlarmsEventDataSuccess, getAlarmsEventDataFail } from "./action";

import { getAlarmsData, getSysLogData, PostAlarmEventsHeper, DeleteAllDeviceAlarmsHelper, PostDeviceAlarmEventsHeper, getAlarmsEventsDataHelper } from "../../helpers/backend_helper";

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


function* getalarmeventData() {
  try {
    const response = yield call(getAlarmsEventsDataHelper);

    yield put(getAlarmsEventDataSuccess(response));
  } catch (error) {
    yield put(getAlarmsEventDataFail(error));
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

function* PostDeviceAlarmSaga(pageNo) {
  try {
    const response = yield call(PostDeviceAlarmEventsHeper, pageNo);
    console.log(response)
    yield put(postdevicealarmeventdatasuccess(response));
  } catch (error) {
    yield put(postdevicealarmeventdatafail(error));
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

export function* watchalarmeventData() {
  yield takeEvery(GET_ALARMS_EVENT_DATA_ACTION, getalarmeventData);
}

export function* watchpostalarmseventdata() {
  yield takeEvery(POST_ALARM_EVENTS_DATA, PostAlarmSaga)
}

export function* watchpostdevicealarmseventdata() {
  yield takeEvery(POST_ALARM_EVENTS_DEVICE_DATA, PostDeviceAlarmSaga)
}

export function* watchdeleteAllDevicesAllAlarmsEvents() {
  yield takeEvery(DELETE_ALL_DEVICES_ALARMS_EVENTS, DeleteAllDevicesAlarmsEventsSaga);
}


function* getAlarmSaga() {
  yield all([fork(watchAlarmsData)]);
  yield all([fork(watchSysLogData)]);
  yield all([fork(watchpostdevicealarmseventdata)]);
  yield all([fork(watchpostalarmseventdata)]);
  yield all([fork(watchdeleteAllDevicesAllAlarmsEvents)]);
  yield all([fork(watchpostdevicealarmseventdata)]);
}

export default getAlarmSaga;