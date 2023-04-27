import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  GET_DEVICES_DATA
} from "./actionTypes";
import {
  getDevicesDataSuccess,
  getDevicesDataFail,
} from "./action";

import { getDevicesData } from "../../helpers/fakebackend_helper";

// TOPOLOGY VIEWER CONFIGURATION

function* fetchDevicesData() {
  try {
    const response = yield call(getDevicesData);
    yield put(getDevicesDataSuccess(response));
  } catch (error) {
    yield put(getDevicesDataFail(error));
  }
}

export function* watchDevicesData() {
  yield takeEvery(GET_DEVICES_DATA, fetchDevicesData);
}

function* getDevicesSaga() {
  yield all([fork(watchDevicesData)]);
}

export default getDevicesSaga;