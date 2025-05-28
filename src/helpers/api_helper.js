import axios from "axios";
import { api } from "../config";

axios.defaults.baseURL = api.API_URL;
axios.defaults.headers.post["Content-Type"] = "application/json";
axios.defaults.headers.post["Accept"] = "*/*";
axios.defaults.headers.post["maxBodyLength"] = Infinity;

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Attach access token before each request
axios.interceptors.request.use(
  (config) => {
    const user = JSON.parse(sessionStorage.getItem("authUser"));
    const token =
      "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhZG1pbkBlY2luZXR3b3Jrcy5jb20iLCJpYXQiOjE3NDg0MzQxMTMsImV4cCI6MTc0ODQ3MDExM30.vxZlYVa4CvEGnK-sGAtihcOL_z0WLVdJOStUQcaZNM9oGuD2h6cbAqjdfmrsSQmOd2W11xd3BNLXj7aakgvd0w";

    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses
axios.interceptors.response.use(
  (response) => (response.data ? response.data : response),
  async (error) => {
    const originalRequest = error.config;
    const user = JSON.parse(sessionStorage.getItem("authUser"));

    // Handle network errors
    const isNetworkError =
      !error.response &&
      (error.code === "ERR_NETWORK" ||
        error.code === "ERR_CONNECTION_REFUSED" ||
        error.message?.includes("Network Error"));

    if (isNetworkError) {
      sessionStorage.removeItem("authUser");
      delete axios.defaults.headers.common["Authorization"];

      return Promise.reject({
        message: "Internet connection or server is down.",
        status: null,
        data: null,
        original: error,
      });
    }

    const status = error?.response?.status;
    const requestUrl = originalRequest?.url;
    const serverMessage = error?.response?.data?.message;

    // Handle 401 and try refresh token
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers["Authorization"] = "Bearer " + token;
              resolve(axios(originalRequest));
            },
            reject: (err) => reject(err),
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = user?.refreshToken;

        const response = await axios.post("/auth/refreshtoken", {
          refreshToken,
        });
        console.log(response);

        const newToken = response.token;
        const newUser = { ...user, token: newToken };
        sessionStorage.setItem("authUser", JSON.stringify(newUser));

        axios.defaults.headers.common["Authorization"] = "Bearer " + newToken;
        processQueue(null, newToken);

        return axios(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        sessionStorage.removeItem("authUser");
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Handle 404 device redirect
    if (status === 404 && requestUrl?.includes("/device")) {
      window.dispatchEvent(new CustomEvent("redirect-to-devices"));
      window.dispatchEvent(
        new CustomEvent("show-redirect-message", { detail: serverMessage })
      );
    }

    return Promise.reject({
      message: serverMessage || error.message || "Something went wrong",
      status,
      data: error.response?.data,
      original: error,
    });
  }
);

// APIClient
class APIClient {
  getAll = (url) => axios.get(url);
  get = (url, params) => {
    const queryString = params
      ? Object.entries(params)
          .map(([key, val]) => `${key}=${val}`)
          .join("&")
      : "";
    return axios.get(`${url}${queryString ? `?${queryString}` : ""}`);
  };
  create = (url, data) => axios.post(url, data);
  update = (url, data) => axios.patch(url, data);
  put = (url, data) => axios.put(url, data);
  delete = (url, data) => axios.delete(url, { data });
}

export { APIClient };
