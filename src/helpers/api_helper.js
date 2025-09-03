import axios from "axios";
import { api } from "../config";
import { REFRESH_TOKEN} from "../helpers/url_helper";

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

// Request Interceptor: attach token
axios.interceptors.request.use(
  (config) => {
    const user = JSON.parse(sessionStorage.getItem("authUser"));
    const token = user?.token;

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response Interceptor: handle 401, 404, timeout
axios.interceptors.response.use(
  (response) => (response.data ? response.data : response),
  async (error) => {
    const originalRequest = error.config;
    const status = error?.response?.status;

    // ✅ Robust request URL extraction
    const requestUrl = (() => {
      if (!originalRequest) return "";
      const { baseURL, url } = originalRequest;

      if (url?.startsWith("http")) return url; // already full
      return baseURL ? `${baseURL}${url}` : url || "";
    })();

    // ✅ Token refresh flow
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers["Authorization"] = `Bearer ${token}`;
              resolve(axios(originalRequest));
            },
            reject: (err) => reject(err),
          });
        });
      }

      isRefreshing = true;

      try {
        const user = JSON.parse(sessionStorage.getItem("authUser"));
        const refreshToken = user?.refreshToken;

        const response = await axios.post(REFRESH_TOKEN, {
          refreshToken,
        });

        const newToken = response.accessToken;
        const newRefreshToken = response.refreshToken;

        const newUser = {
          ...user,
          token: newToken,
          refreshToken: newRefreshToken,
        };
        sessionStorage.setItem("authUser", JSON.stringify(newUser));

        axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        processQueue(null, newToken);

        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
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

    // ✅ 404: Redirect for device routes
    if (status === 404 && requestUrl?.includes("/device")) {
      window.dispatchEvent(new CustomEvent("redirect-to-devices"));
      window.dispatchEvent(
        new CustomEvent("show-redirect-message", {
          detail: error?.response?.data?.message,
        })
      );
    }

    // ✅ Timeout handling (optional)
    if (error.code === "ECONNABORTED") {
      console.warn("⚠️ Request timed out:", requestUrl);
    }

    // ✅ Return a simplified error
    const serverMessage = error?.response?.data?.message;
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
