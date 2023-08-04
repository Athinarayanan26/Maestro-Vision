import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { GET_ALARMS_DATA, GET_SYSLOG_DATA, GET_ALARM_EVENTS_DATA, DELETE_ALARMS_EVENTS_DATA, DELETE_ALL_ALARMS_EVENTS_DATA, DELETE_PARTICULAR_ALARMS_EVENTS_DATA, POST_ALARM_EVENTS_DATA } from "./actionTypes";
import { getAlarmsDataSuccess, getAlarmsDataFail, getsyslogdatasuccess, getsyslogdatafail, getalarmeventdatafail, getalarmeventdatasuccess, deletealarmseventdetailsuccess, deletealarmseventsdatafail, deleteparticularalarmseventdetailsuccess, deleteparticularalarmseventsdatafail, postalarmeventdatafail, postalarmeventdatasuccess } from "./action";

import { getAlarmsData, getSysLogData, getAlarmEventsData, deleteAlarmEventsData, deleteParticularAlarmEventsData, PostAlarmEventsHeper } from "../../helpers/backend_helper";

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

function* fetchAlarmsEventData() {
  try {
    const response = yield call(getAlarmEventsData);

    yield put(getalarmeventdatasuccess(response));
  } catch (error) {
    yield put(getalarmeventdatafail(error));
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

function* DeleteAlarmsEventData(deviceIds) {
  try {
    const response = yield call(deleteAlarmEventsData(deviceIds));

    yield put(deletealarmseventdetailsuccess(response));
  } catch (error) {
    yield put(deletealarmseventsdatafail(error));
  }
}



function* DeleteParticularAlarmsEventData({ deviceIds, name }) {
  console.log(deviceIds, name)
  try {
    const response = yield call(
      deviceIds,
      name
    );
    yield put(deleteparticularalarmseventdetailsuccess(response));
  } catch (error) {
    yield put(deleteparticularalarmseventsdatafail(error));
  }
}

export function* watchAlarmsData() {
  yield takeEvery(GET_ALARMS_DATA, fetchAlarmsData);
}

export function* watchSysLogData() {
  yield takeEvery(GET_SYSLOG_DATA, fetchSysLogData);
}

export function* watchAlarmsEventData() {
  yield takeEvery(GET_ALARM_EVENTS_DATA, fetchAlarmsEventData);
}

export function* watchdeletealarmseventdata() {
  yield takeEvery(DELETE_ALARMS_EVENTS_DATA, DeleteAlarmsEventData)
}

export function* watchdeleteparticularalarmseventdata() {
  yield takeEvery(DELETE_PARTICULAR_ALARMS_EVENTS_DATA, DeleteParticularAlarmsEventData)
}

export function* watchpostalarmseventdata() {
  yield takeEvery(POST_ALARM_EVENTS_DATA, PostAlarmSaga)
}


function* getAlarmSaga() {
  yield all([fork(watchAlarmsData)]);
  yield all([fork(watchSysLogData)]);
  yield all([fork(watchAlarmsEventData)]);
  yield all([fork(watchdeletealarmseventdata)]);
  yield all([fork(watchdeleteparticularalarmseventdata)]);
  yield all([fork(watchpostalarmseventdata)]);
}

export default getAlarmSaga;
