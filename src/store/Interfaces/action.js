import {
  GET_INTERFACE_DATA_SUCCESS,
  GET_INTERFACE_DATA_FAIL,
  GET_INTERFACE_DATA
} from './actionTypes'

export const getInterfaceDataSuccess = data => ({
  type:GET_INTERFACE_DATA_SUCCESS,
  payload:data,
})
export const getInterfaceDataFail = error => ({
  type:GET_INTERFACE_DATA_FAIL,
  payload:error,
})
export const getInterfaceData = (deviceId) =>({
  type: GET_INTERFACE_DATA,
  payload: deviceId
})