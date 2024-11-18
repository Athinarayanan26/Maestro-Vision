import { takeEvery, fork, put, all, call } from "redux-saga/effects";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
//Account Redux states
import {
  ADD_USER_DATA,
  GET_USER_DATA,
  UPDATE_USER_DATA,
  DELETE_USER_DATA_BY_ID,
  GET_USER_DATA_BY_ID,
  CHANGE_PASSWORD,
  CLI_GET_USER_DATA,
  CLI_ADD_USER_DATA,
  CLI_UPDATE_USER_DATA,
  CLI_DELETE_USER_DATA,
} from "./actionType";
import {
  addUserSuccessful,
  addUserFail,
  getUserSuccess,
  getUserFail,
  deleteUserSuccess,
  deleteUserFail,
  updateUserFail,
  updateUserSuccess,
  getUserDataByIdFail,
  getUserDataByIdSuccess,
  changePasswordSuccess,
  changePasswordFail,
  cligetuserSuccess,
  cligetuserFail,
  cliadduserInit,
  cliadduserSuccess,
  cliadduserFail,
  cliupdateuserSuccess,
  cliupdateuserFail,
  clideleteuserInit,
  clideleteuserSuccess,
  clideleteuserFail,
} from "./action";

//Include Both Helper File with needed methods
import {
  postFakeRegister,
  adduserData,
  getUserData,
  putUserData,
  deleteUserById,
  getUserDataById,
  changePassword,
  getcliuser,
  updatecliuser,
  addcliuser,
  deletecliuser,
} from "../../helpers/backend_helper";

// Is user register successfull then direct plot user in redux.
//toast.configure()
function* AddUser({ payload: user }) {
  try {
    const response = yield call(adduserData, user);
    yield put(addUserSuccessful(response));
    toast("Added Successfully", { autoClose: 3000 });
  } catch (error) {
    yield put(addUserFail(error));
    toast(" Add user Failed", { autoClose: 3000 });
  }
}
function* onGetUser() {
  try {
    const response = yield call(getUserData);
    yield put(getUserSuccess(response));
  } catch (error) {
    yield put(getUserFail(error));
  }
}

function* onGetUserById({ payload: userId }) {
  try {
    const response = yield call(getUserDataById, userId);
    yield put(getUserDataByIdSuccess(response));
  } catch (error) {
    yield put(getUserDataByIdFail(error));
  }
}

function* deleteUsersDataById({ payload: userId }) {
  try {
    const response = yield call(deleteUserById, userId);
    yield put(deleteUserSuccess(response));
    if (response.lastadminuser === "yes") {
      toast.error("Cannaot be Deleted (Last Admin User)", {
        autoClose: 3000,
        position: toast.POSITION.TOP_RIGHT,
      });
    } else {
      toast.success(response.message, {
        autoClose: 3000,
        position: toast.POSITION.TOP_RIGHT,
        //hideProgressBar: true,
      });
    }
  } catch (error) {
    yield put(deleteUserFail(error));
    toast.error("Deletion Failed", {
      autoClose: 3000,
      position: toast.POSITION.TOP_RIGHT,
      //hideProgressBar: false,
    });
  }
}

function* onUpdateUser({ payload: userdata }) {
  try {
    const response = yield call(putUserData, userdata);
    yield put(updateUserSuccess(response));
  } catch (error) {
    yield put(updateUserFail(error));
  }
}

function* onChangePassword({ payload: userdata }) {
  try {
    const response = yield call(changePassword, userdata);
    yield put(changePasswordSuccess(response));
  } catch (error) {
    yield put(changePasswordFail(error));
  }
}
function* onGetCliUser({ payload: data }) {
  try {
    const response = yield call(getcliuser, data);
    yield put(cligetuserSuccess(response));
  } catch (error) {
    yield put(cligetuserFail(error));
  }
}
function* onAddCliUser({ payload: data }) {
  try {
    
    yield put(cliadduserInit());
    const response = yield call(addcliuser, data);
    yield put(cliadduserSuccess(response));
    if (response.message != undefined) {
      toast.success("Status: " + response.message,{autoClose: 1000});
    }
  } catch (error) {
    yield put(cliadduserFail(error));
    if (error != undefined) {
      toast.error("Status: " + error,{autoClose: 1000});
    }
  }
}
function* onUpdateCliUser({ payload: data }) {
  try {
    const response = yield call(updatecliuser, data);
    yield put(cliupdateuserSuccess(response));
  } catch (error) {
    yield put(cliupdateuserFail(error));
  }
}

function* onDeleteCliUser({ payload: data }) {
  try {
    yield put(clideleteuserInit())
    const response = yield call(deletecliuser, data);
    yield put(clideleteuserSuccess(response));
  } catch (error) {
    yield put(clideleteuserFail(error));
  }
}
export function* watchUser() {
  yield takeEvery(ADD_USER_DATA, AddUser);
}

export function* watchGetUser() {
  yield takeEvery(GET_USER_DATA, onGetUser);
}

export function* watchGetuserbyid() {
  yield takeEvery(GET_USER_DATA_BY_ID, onGetUserById);
}

export function* watchDeleteUserDataById() {
  yield takeEvery(DELETE_USER_DATA_BY_ID, deleteUsersDataById);
}

export function* watchUpdateUser() {
  yield takeEvery(UPDATE_USER_DATA, onUpdateUser);
}
export function* watchchangepassword() {
  yield takeEvery(CHANGE_PASSWORD, onChangePassword);
}
export function* watchonGetCliUser() {
  yield takeEvery(CLI_GET_USER_DATA, onGetCliUser);
}
export function* watchonAddCliUser() {
  yield takeEvery(CLI_ADD_USER_DATA, onAddCliUser);
}
export function* watchonUpdateCliUser() {
  yield takeEvery(CLI_UPDATE_USER_DATA, onUpdateCliUser);
}
export function* watchonDeleteCliUser() {
  yield takeEvery(CLI_DELETE_USER_DATA, onDeleteCliUser);
}
function* accountSaga() {
  yield all([fork(watchUser)]);
  yield all([fork(watchGetUser)]);
  yield all([fork(watchDeleteUserDataById)]);
  yield all([fork(watchUpdateUser)]);
  yield all([fork(watchGetuserbyid)]);
  yield all([fork(watchchangepassword)]);
  yield all([fork(watchonGetCliUser)]);
  yield all([fork(watchonAddCliUser)]);
  yield all([fork(watchonUpdateCliUser)]);
  yield all([fork(watchonDeleteCliUser)]);
}
export default accountSaga;
