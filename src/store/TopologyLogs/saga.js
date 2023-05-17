import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  GET_ALARMS_DATA,
} from "./actionTypes";
import {
  getAlarmsDataSuccess,
  getAlarmsDataFail,
} from "./action";

import { getAlarmsData} from "../../helpers/fakebackend_helper";

// TOPOLOGY LOGS CONFIGURATION

function* fetchAlarmsData() {
  try {
    const response = yield call(getAlarmsData);
    yield put(getAlarmsDataSuccess(response));
  } catch (error) {
    yield put(getAlarmsDataFail(error));
  }
}


export function* watchAlarmsData() {
  yield takeEvery(GET_ALARMS_DATA, fetchAlarmsData);
}

function* getAlarmSaga() {
  yield all([fork(watchAlarmsData)]);
}

export default getAlarmSaga;
