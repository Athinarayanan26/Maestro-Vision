import { combineReducers } from "redux";

// Front
import Layout from "./layouts/reducer";

// Authentication
import Login from "./auth/login/reducer";
import Account from "./auth/register/reducer";
import ForgetPassword from "./auth/forgetpwd/reducer";
import Profile from "./auth/profile/reducer";

//Calendar
import Calendar from "./calendar/reducer";
//Chat
import chat from "./chat/reducer";
//Ecommerce
import Ecommerce from "./ecommerce/reducer";

//Project
import Projects from "./projects/reducer";

// Tasks
import Tasks from "./tasks/reducer";
//Form advanced
import changeNumber from "./formAdvanced/reducer";

//Crypto
import Crypto from "./crypto/reducer";

//TicketsList
import Tickets from "./tickets/reducer";
//Crm
import Crm from "./crm/reducer";

//Invoice
import Invoice from "./invoice/reducer";

//Mailbox
import Mailbox from "./mailbox/reducer";

// Dashboard Analytics
import DashboardAnalytics from "./dashboardAnalytics/reducer";

// Dashboard CRM
import DashboardCRM from "./dashboardCRM/reducer";

// Dashboard Ecommerce
import DashboardEcommerce from "./dashboardEcommerce/reducer";

// Dashboard Cryto
import DashboardCrypto from "./dashboardCrypto/reducer";

// Dashboard Cryto
import DashboardProject from "./dashboardProject/reducer";

// Dashboard NFT
import DashboardNFT from "./dashboardNFT/reducer";

// Pages > Team
import Team from "./team/reducer";

// File Manager
import FileManager from "./fileManager/reducer"

// To do
import Todos from "./todos/reducer"

//Job 
import Jobs from "./job/reducer";

// Device Management
import {addMapsReducers,DashboardManagement} from './PacketProker/reducer'

import Demo from "./demo/reducer";

import PacketProker_reducer from './PacketProker/reducer'

import TopologyViewerData from "./TopologyViewer/reducer";

import Interface_reducer from "./Interfaces/reducer"
//API Key
import APIKey from "./apikey/reducer";

// Devices
import DevicesListData from "./DevicesList/reducer";

// XConnect
import XConnect_Reducer from "./XConnect/reducer";

//Users Management
import Users from "./user/reducer";

const rootReducer = combineReducers({
    // public
    Layout,
    Login,
    Account,
    ForgetPassword,
    Profile,
    // NMS
    Demo,
    PacketProker_reducer,
    TopologyViewerData,
    Interface_reducer,
    DevicesListData,
    XConnect_Reducer,
    Users,
});

export default rootReducer;