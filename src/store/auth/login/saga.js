import { call, put, takeEvery } from "redux-saga/effects";
import { LOGIN_USER, LOGOUT_USER } from "./actionTypes";
import {
  apiError,
  loginInit,
  loginSuccess,
  logoutUserSuccess,
} from "./actions";
import {
  postFakeLogin,
  postJwtLogin,
  postJwtLogOut,
} from "../../../helpers/backend_helper";
import { toast } from "react-toastify";

function* loginUser({ payload: { user, history } }) {
  try {
    if (process.env.REACT_APP_DEFAULTAUTH === "jwt") {
      yield put(loginInit());
      const response = yield call(postJwtLogin, {
        username: user.email,
        password: user.password,
      });
      sessionStorage.setItem("authUser", JSON.stringify(response));
      if (response) {
        toast.success("User logged in successfully");
        yield put(loginSuccess(response));
        history("/dashboard");
      } else {
        yield put(apiError(response));
      }
    } else if (process.env.REACT_APP_API_URL) {
      const response = yield call(postFakeLogin, {
        email: user.email,
        password: user.password,
      });
      if (response.status === "success") {
        yield put(loginSuccess(response));
        history("/dashboard");
        sessionStorage.setItem("authUser", JSON.stringify(response));
      } else {
        yield put(apiError(response));
      }
    }
  } catch (error) {
    let message = error?.message.split(":")[1];
    toast.error(message || "Invalid username and password!");
    yield put(apiError(message));
  }
}

function* logoutUser(action) {
  const { payload } = action || {};
  const { refreshToken, navigate } = payload;

  try {
    if (process.env.REACT_APP_DEFAULTAUTH === "jwt") {
      yield call(postJwtLogOut, { refreshToken });
    }

    sessionStorage.removeItem("authUser");

    if (process.env.REACT_APP_DEFAULTAUTH !== "firebase") {
      yield put(logoutUserSuccess(LOGOUT_USER, true));
    }

    navigate("/login");
    toast.success("User logout successfully");
  } catch (error) {
    yield put(apiError(LOGOUT_USER, error));
  }
}

function* authSaga() {
  yield takeEvery(LOGIN_USER, loginUser);
  yield takeEvery(LOGOUT_USER, logoutUser);
}

export default authSaga;
