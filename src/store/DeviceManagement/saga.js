import { call, put, takeEvery, all, fork } from "redux-saga/effects";

// Crypto Redux States
import { ADD_MAP_DATA } from "./actionType";
import { ADD_MAP_SUCCESS, ADD_MAP_ERROR, } from "./action";

//Include Both Helper File with needed methods
import {
  addMapsConf
}
  from "../../helpers/fakebackend_helper";

function* addMapsConfiguration({ payload: data }) {
  try {
    const response = yield call(addMapsConf);
    yield put(ADD_MAP_SUCCESS(ADD_MAP_DATA, response));
  } catch (error) {
    yield put(ADD_MAP_ERROR(ADD_MAP_DATA, error));
  }
}

export function* watchAddedMapData() {
  yield takeEvery(ADD_MAP_DATA, addMapsConfiguration);
}

function* dashboardDeviceManagement() {
  yield all([fork(watchAddedMapData)]);
}

export default dashboardDeviceManagement;
