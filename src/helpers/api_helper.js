import axios from "axios";
import { api } from "../config";

// Set base URL
axios.defaults.baseURL = api.API_URL;

// Default headers
axios.defaults.headers.post["Content-Type"] = "application/json";
axios.defaults.headers.post["Accept"] = "*/*";
axios.defaults.headers.post["maxBodyLength"] = Infinity;

// Retrieve auth token from session storage
const authUser = JSON.parse(sessionStorage.getItem("authUser") || "{}");
if (authUser.token) {
  axios.defaults.headers.common["Authorization"] = "Bearer " + authUser.token;
}

// Intercepting responses to handle errors globally
axios.interceptors.response.use(
  function (response) {
    return response.data ? response.data : response;
  },
  function (error) {
    let message;
    const status = error.response?.status;
    switch (status) {
      case 500:
        message = "Internal Server Error";
        break;
      case 401:
        message = "Invalid credentials";
        break;
      case 404:
        message = "Sorry! The data you are looking for could not be found";
        break;
      default:
        message =
          error.response?.data?.message || error.message || "An error occurred";
    }
    return Promise.reject(new Error(message));
  }
);

/**
 * Sets the default authorization token
 * @param {string} token
 */
const setAuthorization = (token) => {
  axios.defaults.headers.common["Authorization"] = "Bearer " + token;
};

class APIClient {
  /**
   * Fetches all data from the given URL
   * @param {string} url
   * @returns {Promise}
   */
  getAll = (url) => axios.get(url);

  /**
   * Fetches data from the given URL with optional query parameters
   * @param {string} url
   * @param {object} params
   * @returns {Promise}
   */
  get = (url, params) => {
    let response;

    let paramKeys = [];

    if (params) {
      Object.keys(params).map((key) => {
        paramKeys.push(key + "=" + params[key]);
        return paramKeys;
      });

      const queryString =
        paramKeys && paramKeys.length ? paramKeys.join("&") : "";
      response = axios.get(`${url}?${queryString}`, params);
    } else {
      response = axios.get(`${url}`, params);
    }

    return response;
  };
 
  /**
   * Sends a POST request to create a new resource
   * @param {string} url
   * @param {object} data
   * @returns {Promise}
   */
  create = (url, data) => axios.post(url, data);

  /**
   * Updates a resource with PATCH request
   * @param {string} url
   * @param {object} data
   * @returns {Promise}
   */
  update = (url, data) => axios.patch(url, data);

  /**
   * Replaces a resource with a PUT request
   * @param {string} url
   * @param {object} data
   * @returns {Promise}
   */
  put = (url, data) => axios.put(url, data);

  /**
   * Deletes a resource
   * @param {string} url
   * @param {object} config
   * @returns {Promise}
   */
  delete = (url, config) => axios.delete(url, { ...config });
}

/**
 * Retrieves the logged-in user from session storage
 * @returns {object | null}
 */
const getLoggedinUser = () => {
  const user = sessionStorage.getItem("authUser");
  return user ? JSON.parse(user) : null;
};

export { APIClient, setAuthorization, getLoggedinUser };
