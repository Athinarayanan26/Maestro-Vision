import axios from "axios";
import { api } from "../config";

// Base configuration
axios.defaults.baseURL = api.API_URL;
axios.defaults.timeout = 30000; // ⏱️ 30 seconds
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

// Request interceptor to attach access token
axios.interceptors.request.use(
  (config) => {
    const user = JSON.parse(sessionStorage.getItem("authUser"));
    const token = user?.token;

    if (token) {
      config.headers["Authorization"] = "Bearer " + token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling and token refresh
axios.interceptors.response.use(
  (response) => (response.data ? response.data : response),
  async (error) => {
    const originalRequest = error.config;
    const user = JSON.parse(sessionStorage.getItem("authUser"));

    const status = error?.response?.status;
    const requestUrl = originalRequest?.url;
    const serverMessage = error?.response?.data?.message;

    // Token refresh logic for 401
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

        const response = await axios.post("/api/auth/refreshtoken", {
          refreshToken,
        });
        console.log("response", response);
        const newToken = response.accessToken;
        const newrefreshToken = response.refreshToken;
        console.log("user", user);
        const newUser = {
          ...user,
          token: newToken,
          refreshToken: newrefreshToken,
        };
        console.log("newUser", newUser);
        sessionStorage.setItem("authUser", JSON.stringify(newUser));

        axios.defaults.headers.common["Authorization"] = "Bearer " + newToken;
        processQueue(null, newToken);

        return axios(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        sessionStorage.removeItem("authUser");
        return Promise.reject(
          new Error("Session expired. Please log in again.")
        );
      } finally {
        isRefreshing = false;
      }
    }

    // 404 redirection logic for device-related routes
    if (status === 404 && requestUrl?.includes("/device")) {
      window.dispatchEvent(new CustomEvent("redirect-to-devices"));
      window.dispatchEvent(
        new CustomEvent("show-redirect-message", { detail: serverMessage })
      );
    }

    // Return simplified error object
    return Promise.reject(
      new Error(serverMessage || error.message || "Something went wrong")
    );
  }
);

// APIClient class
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
