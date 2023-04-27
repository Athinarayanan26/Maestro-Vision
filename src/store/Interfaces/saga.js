import { takeEvery, put, call, all, fork } from "redux-saga/effects";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
 GET_INTERFACE_DATA
} from "./actionTypes";
import {
  getInterfaceDataSuccess, getInterfaceDataFail
} from "./action";

import { getInterfacesData } from "../../helpers/fakebackend_helper";

// INTERFACES LIST

function* fetchInterfaceDataById(deviceId) {
  try {
    console.log(deviceId);
    const response = yield call(getInterfacesData, deviceId.payload);
    yield put(getInterfaceDataSuccess(response));
  } catch (error) {
    yield put(getInterfaceDataFail(error));
  }
}

export function* watchInterfaceData() {
  yield takeEvery(GET_INTERFACE_DATA, fetchInterfaceDataById);
}

function* getInterfaceSaga() {
  yield all([fork(watchInterfaceData)]);
}

export default getInterfaceSaga;