import {
    GET_USER_DATA,
    GET_USER_DATA_SUCCESS,
    GET_USER_DATA_FAIL,
    
    ADD_USER_DATA,
    ADD_USER_DATA_SUCCESS,
    ADD_USER_DATA_FAIL,
    
    UPDATE_USER_DATA,
    UPDATE_USER_DATA_SUCCESS,
    UPDATE_USER_DATA_FAIL,
    
    DELETE_USER_DATA,
    DELETE_USER_DATA_SUCCESS,
    DELETE_USER_DATA_FAIL,
} from './actionType'

// Get user

export const getUserSuccess = (user) => ({
    type:GET_USER_DATA_SUCCESS,
    payload:user
})
export const getUserFail = (error) => ({
    type:GET_USER_DATA_FAIL,
    payload:error})
export const getUserData = () => ({
    type:GET_USER_DATA
})

// Add user

export const addUserSuccess = () => ({})
export const addUserFail = () => ({})
export const addUserData = () => ({})

// Update user

export const updateUserSuccess = () => ({})
export const updateUserFail = () => ({})
export const updateUserData = () => ({})

// Delete user

export const deleteUserSuccess = () => ({})
export const deleteUserFail = () =>({})
export const deleteUserData = () => ({})