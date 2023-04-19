import {combineReducers, applyMiddleware} from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension'

import { configureStore } from '@reduxjs/toolkit'
let initialState = {}
const reducer = combineReducers({
})
const middlware = [require('redux-immutable-state-invariant').default(),thunk];
const store = configureStore({reducer:reducer}, initialState, composeWithDevTools(applyMiddleware(...middlware)))

export default store;