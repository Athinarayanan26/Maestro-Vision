import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { GET_ALARMS_DATA, GET_SYSLOG_DATA } from "./actionTypes";
import { getAlarmsDataSuccess, getAlarmsDataFail, getsyslogdatasuccess, getsyslogdatafail } from "./action";

import { getAlarmsData, getSysLogData } from "../../helpers/backend_helper";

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

export function* watchAlarmsData() {
  yield takeEvery(GET_ALARMS_DATA, fetchAlarmsData);
}

export function* watchSysLogData() {
  yield takeEvery(GET_SYSLOG_DATA, fetchSysLogData);
}

function* getAlarmSaga() {
  yield all([fork(watchAlarmsData)]);
  yield all([fork(watchSysLogData)]);
}

export default getAlarmSaga;
