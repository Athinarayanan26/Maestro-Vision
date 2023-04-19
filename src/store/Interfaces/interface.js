import { call, put, takeEvery, all, fork } from "redux-saga/effects";

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
    GET_MAP_INT_DATA,
    SET_MAP_INT_DATA
} from "./actionTypes";

import {
    getMapIntSuccess,
    getMapIntFail
} from './action'

import {
    getMapData
} from "../../helpers/fakebackend_helper";

function* getAllMapData() {
    try {
      const response = yield call(getMapData);
      console.log(response)
      yield put(getMapIntSuccess(GET_MAP_INT_DATA, response.data));
    } catch (error) {
      yield put(getMapIntFail(GET_MAP_INT_DATA, error));
    }
  }


  export function* watchgetAllMapData() {
    yield takeEvery(GET_MAP_INT_DATA, getAllMapData);
  }  

  function* interfacesSaga() {
    yield all([
      fork(watchgetAllMapData),
    ]);
  }
  
  export default interfacesSaga;
