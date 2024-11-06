

import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  UncontrolledTooltip,
  Placeholder,
} from "reactstrap";
import Loadersm from "../../../Components/Common/Loadersm";

import { useSelector, useDispatch } from "react-redux";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { Modals } from "../../Layer/XConnect/Modal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import PortUP from "../../../assets/images/device/image (8).png";
import PortDOWN from "../../../assets/images/device/image (9).png";
import PortRED from "../../../assets/images/device/image (7).png";
import QSPF from "../../../assets/images/device/qspf.png";
import { useParams } from "react-router-dom";
import { SimplePie } from "../../Charts/PieCharts";
import { toast } from 'react-toastify';

const Interface = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "DPB-NMS" + " | Interface";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceVersion = useParams().osVersion;
  const [goldstonemodalProps, setGoldstoneModalProps] = useState();
  const [modalProps, setModalProps] = useState({ section: "" });
  const [interfaceData, setInterfaceData] = useState([]);
  const [interfaceDataSearch, setInterfaceDataSearch] = useState([]);
  const [piuInterfaceData, setPiuInterfaceData] = useState([]);
  const [portChannelData, setportChannelData] = useState([]);
  const [portchannelSearch, setPortchannelDataSearch] = useState([]);
  const [rightColumn, setRightColumn] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({});
  const [deviceID, setDeviceID] = useState(deviceIpAddress);
  const [showDeviceSelection, setShowDeviceSelection] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const [selectedInterface, setSelectedInterface] = useState(null);
  const [chartData, setChartData] = useState(null);


  // redux data
  const interfaceDataSet = useSelector(
    (state) => state.Interface_reducer?.interfaceData
  );
  const InterfaceDataLoading = useSelector(
    (state) => state.Interface_reducer?.InterfaceDataLoading
  );


//   const interfaceDataSet = {
//     "interfaceList": [
//       {
//         "name": "Ethernet0",
//         "operationStatus": "down",
//         "adminStatus": true,
//         "lanes": "49,50,51,52",
//         "alias": "hundredGigE1",
//         "speed": "40G",
//         "inOctets": "0",
//         "inUnicastPkts": "0",
//         "inBroadcastPkts": "0",
//         "inMulticastPkts": "0",
//         "inDiscards": "0",
//         "inErrors": "0",
//         "inUnknownProtos": "0",
//         "outOctets": "0",
//         "outUnicastPkts": "0",
//         "outBroadcastPkts": "0",
//         "outMulticastPkts": "0",
//         "outDiscards": "0",
//         "outErrors": "0",
//         "mtu": "9100",
//         "interfaceType": null,
//         "autoNegotiate": null,
//         "fec": null,
//         "description": "",
//         "lagValue": null,
//         "sourcePortLabel": null,
//         "breakoutMode": "1x100G",
//         "supportedSpeeds": [
//             "40G",
//             "100G"
//         ],
//         "isLicensed": true
//     },
//     {
//         "name": "Ethernet4",
//         "operationStatus": "down",
//         "adminStatus": true,
//         "lanes": "53,54,55,56",
//         "alias": "hundredGigE2",
//         "speed": "100G",
//         "inOctets": "0",
//         "inUnicastPkts": "0",
//         "inBroadcastPkts": "0",
//         "inMulticastPkts": "0",
//         "inDiscards": "0",
//         "inErrors": "0",
//         "inUnknownProtos": "0",
//         "outOctets": "0",
//         "outUnicastPkts": "0",
//         "outBroadcastPkts": "0",
//         "outMulticastPkts": "0",
//         "outDiscards": "0",
//         "outErrors": "0",
//         "mtu": "9100",
//         "interfaceType": null,
//         "autoNegotiate": null,
//         "fec": null,
//         "description": "",
//         "lagValue": null,
//         "sourcePortLabel": null,
//         "breakoutMode": "1x100G",
//         "supportedSpeeds": [
//             "40G",
//             "100G"
//         ],
//         "isLicensed": true
//     },
//     {
//         "name": "Ethernet8",
//         "operationStatus": "up",
//         "adminStatus": true,
//         "lanes": "57,58,59,60",
//         "alias": "hundredGigE3",
//         "speed": "100G",
//         "inOctets": "108552",
//         "inUnicastPkts": "0",
//         "inBroadcastPkts": "0",
//         "inMulticastPkts": "430",
//         "inDiscards": "2",
//         "inErrors": "0",
//         "inUnknownProtos": "0",
//         "outOctets": "113688",
//         "outUnicastPkts": "0",
//         "outBroadcastPkts": "0",
//         "outMulticastPkts": "430",
//         "outDiscards": "0",
//         "outErrors": "0",
//         "mtu": "9101",
//         "interfaceType": null,
//         "autoNegotiate": null,
//         "fec": null,
//         "description": "",
//         "lagValue": null,
//         "sourcePortLabel": null,
//         "breakoutMode": "1x100G",
//         "supportedSpeeds": [
//             "40G",
//             "100G"
//         ],
//         "isLicensed": true
//     },
//     {
//         "name": "Ethernet12",
//         "operationStatus": "down",
//         "adminStatus": true,
//         "lanes": "61,62,63,64",
//         "alias": "hundredGigE4",
//         "speed": "100G",
//         "inOctets": "0",
//         "inUnicastPkts": "0",
//         "inBroadcastPkts": "0",
//         "inMulticastPkts": "0",
//         "inDiscards": "0",
//         "inErrors": "0",
//         "inUnknownProtos": "0",
//         "outOctets": "0",
//         "outUnicastPkts": "0",
//         "outBroadcastPkts": "0",
//         "outMulticastPkts": "0",
//         "outDiscards": "0",
//         "outErrors": "0",
//         "mtu": "9100",
//         "interfaceType": null,
//         "autoNegotiate": null,
//         "fec": null,
//         "description": "",
//         "lagValue": null,
//         "sourcePortLabel": null,
//         "breakoutMode": "1x100G",
//         "supportedSpeeds": [
//             "40G",
//             "100G"
//         ],
//         "isLicensed": true
//     },
//     {
//         "name": "Ethernet16",
//         "operationStatus": "down",
//         "adminStatus": true,
//         "lanes": "65,66,67,68",
//         "alias": "hundredGigE5",
//         "speed": "100G",
//         "inOctets": "0",
//         "inUnicastPkts": "0",
//         "inBroadcastPkts": "0",
//         "inMulticastPkts": "0",
//         "inDiscards": "0",
//         "inErrors": "0",
//         "inUnknownProtos": "0",
//         "outOctets": "0",
//         "outUnicastPkts": "0",
//         "outBroadcastPkts": "0",
//         "outMulticastPkts": "0",
//         "outDiscards": "0",
//         "outErrors": "0",
//         "mtu": "9100",
//         "interfaceType": null,
//         "autoNegotiate": null,
//         "fec": null,
//         "description": "",
//         "lagValue": null,
//         "sourcePortLabel": null,
//         "breakoutMode": "1x100G",
//         "supportedSpeeds": [
//             "40G",
//             "100G"
//         ],
//         "isLicensed": true
//     },
//     {
//       "name": "Ethernet0",
//       "operationStatus": "down",
//       "adminStatus": true,
//       "lanes": "49,50,51,52",
//       "alias": "hundredGigE1",
//       "speed": "40G",
//       "inOctets": "0",
//       "inUnicastPkts": "0",
//       "inBroadcastPkts": "0",
//       "inMulticastPkts": "0",
//       "inDiscards": "0",
//       "inErrors": "0",
//       "inUnknownProtos": "0",
//       "outOctets": "0",
//       "outUnicastPkts": "0",
//       "outBroadcastPkts": "0",
//       "outMulticastPkts": "0",
//       "outDiscards": "0",
//       "outErrors": "0",
//       "mtu": "9100",
//       "interfaceType": null,
//       "autoNegotiate": null,
//       "fec": null,
//       "description": "",
//       "lagValue": null,
//       "sourcePortLabel": null,
//       "breakoutMode": "1x100G",
//       "supportedSpeeds": [
//           "40G",
//           "100G"
//       ],
//       "isLicensed": true
//   },
//   {
//       "name": "Ethernet4",
//       "operationStatus": "down",
//       "adminStatus": true,
//       "lanes": "53,54,55,56",
//       "alias": "hundredGigE2",
//       "speed": "100G",
//       "inOctets": "0",
//       "inUnicastPkts": "0",
//       "inBroadcastPkts": "0",
//       "inMulticastPkts": "0",
//       "inDiscards": "0",
//       "inErrors": "0",
//       "inUnknownProtos": "0",
//       "outOctets": "0",
//       "outUnicastPkts": "0",
//       "outBroadcastPkts": "0",
//       "outMulticastPkts": "0",
//       "outDiscards": "0",
//       "outErrors": "0",
//       "mtu": "9100",
//       "interfaceType": null,
//       "autoNegotiate": null,
//       "fec": null,
//       "description": "",
//       "lagValue": null,
//       "sourcePortLabel": null,
//       "breakoutMode": "1x100G",
//       "supportedSpeeds": [
//           "40G",
//           "100G"
//       ],
//       "isLicensed": true
//   },
//   {
//       "name": "Ethernet8",
//       "operationStatus": "up",
//       "adminStatus": true,
//       "lanes": "57,58,59,60",
//       "alias": "hundredGigE3",
//       "speed": "100G",
//       "inOctets": "108552",
//       "inUnicastPkts": "0",
//       "inBroadcastPkts": "0",
//       "inMulticastPkts": "430",
//       "inDiscards": "2",
//       "inErrors": "0",
//       "inUnknownProtos": "0",
//       "outOctets": "113688",
//       "outUnicastPkts": "0",
//       "outBroadcastPkts": "0",
//       "outMulticastPkts": "430",
//       "outDiscards": "0",
//       "outErrors": "0",
//       "mtu": "9101",
//       "interfaceType": null,
//       "autoNegotiate": null,
//       "fec": null,
//       "description": "",
//       "lagValue": null,
//       "sourcePortLabel": null,
//       "breakoutMode": "1x100G",
//       "supportedSpeeds": [
//           "40G",
//           "100G"
//       ],
//       "isLicensed": true
//   },
//   {
//       "name": "Ethernet12",
//       "operationStatus": "down",
//       "adminStatus": true,
//       "lanes": "61,62,63,64",
//       "alias": "hundredGigE4",
//       "speed": "100G",
//       "inOctets": "0",
//       "inUnicastPkts": "0",
//       "inBroadcastPkts": "0",
//       "inMulticastPkts": "0",
//       "inDiscards": "0",
//       "inErrors": "0",
//       "inUnknownProtos": "0",
//       "outOctets": "0",
//       "outUnicastPkts": "0",
//       "outBroadcastPkts": "0",
//       "outMulticastPkts": "0",
//       "outDiscards": "0",
//       "outErrors": "0",
//       "mtu": "9100",
//       "interfaceType": null,
//       "autoNegotiate": null,
//       "fec": null,
//       "description": "",
//       "lagValue": null,
//       "sourcePortLabel": null,
//       "breakoutMode": "1x100G",
//       "supportedSpeeds": [
//           "40G",
//           "100G"
//       ],
//       "isLicensed": true
//   },
//   {
//       "name": "Ethernet16",
//       "operationStatus": "down",
//       "adminStatus": true,
//       "lanes": "65,66,67,68",
//       "alias": "hundredGigE5",
//       "speed": "100G",
//       "inOctets": "0",
//       "inUnicastPkts": "0",
//       "inBroadcastPkts": "0",
//       "inMulticastPkts": "0",
//       "inDiscards": "0",
//       "inErrors": "0",
//       "inUnknownProtos": "0",
//       "outOctets": "0",
//       "outUnicastPkts": "0",
//       "outBroadcastPkts": "0",
//       "outMulticastPkts": "0",
//       "outDiscards": "0",
//       "outErrors": "0",
//       "mtu": "9100",
//       "interfaceType": null,
//       "autoNegotiate": null,
//       "fec": null,
//       "description": "",
//       "lagValue": null,
//       "sourcePortLabel": null,
//       "breakoutMode": "1x100G",
//       "supportedSpeeds": [
//           "40G",
//           "100G"
//       ],
//       "isLicensed": true
//   },
//   {
//     "name": "Ethernet0",
//     "operationStatus": "down",
//     "adminStatus": true,
//     "lanes": "49,50,51,52",
//     "alias": "hundredGigE1",
//     "speed": "40G",
//     "inOctets": "0",
//     "inUnicastPkts": "0",
//     "inBroadcastPkts": "0",
//     "inMulticastPkts": "0",
//     "inDiscards": "0",
//     "inErrors": "0",
//     "inUnknownProtos": "0",
//     "outOctets": "0",
//     "outUnicastPkts": "0",
//     "outBroadcastPkts": "0",
//     "outMulticastPkts": "0",
//     "outDiscards": "0",
//     "outErrors": "0",
//     "mtu": "9100",
//     "interfaceType": null,
//     "autoNegotiate": null,
//     "fec": null,
//     "description": "",
//     "lagValue": null,
//     "sourcePortLabel": null,
//     "breakoutMode": "1x100G",
//     "supportedSpeeds": [
//         "40G",
//         "100G"
//     ],
//     "isLicensed": true
// },
// {
//     "name": "Ethernet4",
//     "operationStatus": "down",
//     "adminStatus": true,
//     "lanes": "53,54,55,56",
//     "alias": "hundredGigE2",
//     "speed": "100G",
//     "inOctets": "0",
//     "inUnicastPkts": "0",
//     "inBroadcastPkts": "0",
//     "inMulticastPkts": "0",
//     "inDiscards": "0",
//     "inErrors": "0",
//     "inUnknownProtos": "0",
//     "outOctets": "0",
//     "outUnicastPkts": "0",
//     "outBroadcastPkts": "0",
//     "outMulticastPkts": "0",
//     "outDiscards": "0",
//     "outErrors": "0",
//     "mtu": "9100",
//     "interfaceType": null,
//     "autoNegotiate": null,
//     "fec": null,
//     "description": "",
//     "lagValue": null,
//     "sourcePortLabel": null,
//     "breakoutMode": "1x100G",
//     "supportedSpeeds": [
//         "40G",
//         "100G"
//     ],
//     "isLicensed": true
// },
// {
//     "name": "Ethernet8",
//     "operationStatus": "up",
//     "adminStatus": true,
//     "lanes": "57,58,59,60",
//     "alias": "hundredGigE3",
//     "speed": "100G",
//     "inOctets": "108552",
//     "inUnicastPkts": "0",
//     "inBroadcastPkts": "0",
//     "inMulticastPkts": "430",
//     "inDiscards": "2",
//     "inErrors": "0",
//     "inUnknownProtos": "0",
//     "outOctets": "113688",
//     "outUnicastPkts": "0",
//     "outBroadcastPkts": "0",
//     "outMulticastPkts": "430",
//     "outDiscards": "0",
//     "outErrors": "0",
//     "mtu": "9101",
//     "interfaceType": null,
//     "autoNegotiate": null,
//     "fec": null,
//     "description": "",
//     "lagValue": null,
//     "sourcePortLabel": null,
//     "breakoutMode": "1x100G",
//     "supportedSpeeds": [
//         "40G",
//         "100G"
//     ],
//     "isLicensed": true
// },
// {
//     "name": "Ethernet12",
//     "operationStatus": "down",
//     "adminStatus": true,
//     "lanes": "61,62,63,64",
//     "alias": "hundredGigE4",
//     "speed": "100G",
//     "inOctets": "0",
//     "inUnicastPkts": "0",
//     "inBroadcastPkts": "0",
//     "inMulticastPkts": "0",
//     "inDiscards": "0",
//     "inErrors": "0",
//     "inUnknownProtos": "0",
//     "outOctets": "0",
//     "outUnicastPkts": "0",
//     "outBroadcastPkts": "0",
//     "outMulticastPkts": "0",
//     "outDiscards": "0",
//     "outErrors": "0",
//     "mtu": "9100",
//     "interfaceType": null,
//     "autoNegotiate": null,
//     "fec": null,
//     "description": "",
//     "lagValue": null,
//     "sourcePortLabel": null,
//     "breakoutMode": "1x100G",
//     "supportedSpeeds": [
//         "40G",
//         "100G"
//     ],
//     "isLicensed": true
// },
// {
//     "name": "Ethernet16",
//     "operationStatus": "down",
//     "adminStatus": true,
//     "lanes": "65,66,67,68",
//     "alias": "hundredGigE5",
//     "speed": "100G",
//     "inOctets": "0",
//     "inUnicastPkts": "0",
//     "inBroadcastPkts": "0",
//     "inMulticastPkts": "0",
//     "inDiscards": "0",
//     "inErrors": "0",
//     "inUnknownProtos": "0",
//     "outOctets": "0",
//     "outUnicastPkts": "0",
//     "outBroadcastPkts": "0",
//     "outMulticastPkts": "0",
//     "outDiscards": "0",
//     "outErrors": "0",
//     "mtu": "9100",
//     "interfaceType": null,
//     "autoNegotiate": null,
//     "fec": null,
//     "description": "",
//     "lagValue": null,
//     "sourcePortLabel": null,
//     "breakoutMode": "1x100G",
//     "supportedSpeeds": [
//         "40G",
//         "100G"
//     ],
//     "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet0",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "49,50,51,52",
//   "alias": "hundredGigE1",
//   "speed": "40G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet4",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "53,54,55,56",
//   "alias": "hundredGigE2",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet8",
//   "operationStatus": "up",
//   "adminStatus": true,
//   "lanes": "57,58,59,60",
//   "alias": "hundredGigE3",
//   "speed": "100G",
//   "inOctets": "108552",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "430",
//   "inDiscards": "2",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "113688",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "430",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9101",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet12",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "61,62,63,64",
//   "alias": "hundredGigE4",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
// {
//   "name": "Ethernet16",
//   "operationStatus": "down",
//   "adminStatus": true,
//   "lanes": "65,66,67,68",
//   "alias": "hundredGigE5",
//   "speed": "100G",
//   "inOctets": "0",
//   "inUnicastPkts": "0",
//   "inBroadcastPkts": "0",
//   "inMulticastPkts": "0",
//   "inDiscards": "0",
//   "inErrors": "0",
//   "inUnknownProtos": "0",
//   "outOctets": "0",
//   "outUnicastPkts": "0",
//   "outBroadcastPkts": "0",
//   "outMulticastPkts": "0",
//   "outDiscards": "0",
//   "outErrors": "0",
//   "mtu": "9100",
//   "interfaceType": null,
//   "autoNegotiate": null,
//   "fec": null,
//   "description": "",
//   "lagValue": null,
//   "sourcePortLabel": null,
//   "breakoutMode": "1x100G",
//   "supportedSpeeds": [
//       "40G",
//       "100G"
//   ],
//   "isLicensed": true
// },
//         {
//             "name": "Ethernet0",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "49,50,51,52",
//             "alias": "hundredGigE1",
//             "speed": "40G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet4",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "53,54,55,56",
//             "alias": "hundredGigE2",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet8",
//             "operationStatus": "up",
//             "adminStatus": true,
//             "lanes": "57,58,59,60",
//             "alias": "hundredGigE3",
//             "speed": "100G",
//             "inOctets": "108552",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "430",
//             "inDiscards": "2",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "113688",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "430",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9101",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet12",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "61,62,63,64",
//             "alias": "hundredGigE4",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet16",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "65,66,67,68",
//             "alias": "hundredGigE5",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet20",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "69,70,71,72",
//             "alias": "hundredGigE6",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet24",
//             "operationStatus": "up",
//             "adminStatus": true,
//             "lanes": "73,74,75,76",
//             "alias": "hundredGigE7",
//             "speed": "40G",
//             "inOctets": "108712",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "428",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "113848",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "428",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet28",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "77,78,79,80",
//             "alias": "hundredGigE8",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet32",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "33,34,35,36",
//             "alias": "hundredGigE9",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet36",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "37,38,39,40",
//             "alias": "hundredGigE10",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet40",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "41,42,43,44",
//             "alias": "hundredGigE11",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet44",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "45,46,47,48",
//             "alias": "hundredGigE12",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet48",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "81,82,83,84",
//             "alias": "hundredGigE13",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet52",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "85,86,87,88",
//             "alias": "hundredGigE14",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet56",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "89,90,91,92",
//             "alias": "hundredGigE15",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet60",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "93,94,95,96",
//             "alias": "hundredGigE16",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet64",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "97,98,99,100",
//             "alias": "hundredGigE17",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet68",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "101,102,103,104",
//             "alias": "hundredGigE18",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet72",
//             "operationStatus": "up",
//             "adminStatus": true,
//             "lanes": "105,106,107,108",
//             "alias": "hundredGigE19",
//             "speed": "100G",
//             "inOctets": "25163",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "103",
//             "inDiscards": "16",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "24895",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "101",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet76",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "109,110,111,112",
//             "alias": "hundredGigE20",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet80",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "17,18,19,20",
//             "alias": "hundredGigE21",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": false
//         },
//         {
//             "name": "Ethernet84",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "21,22,23,24",
//             "alias": "hundredGigE22",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet88",
//             "operationStatus": "up",
//             "adminStatus": true,
//             "lanes": "25,26,27,28",
//             "alias": "hundredGigE23",
//             "speed": "100G",
//             "inOctets": "108712",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "428",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "114276",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "428",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet92",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "29,30,31,32",
//             "alias": "hundredGigE24",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": false
//         },
//         {
//             "name": "Ethernet96",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "113,114,115,116",
//             "alias": "hundredGigE25",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "null",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet100",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "117,118,119,120",
//             "alias": "hundredGigE26",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet104",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "121,122,123,124",
//             "alias": "hundredGigE27",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet108",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "125,126,127,128",
//             "alias": "hundredGigE28",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet112",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "1,2,3,4",
//             "alias": "hundredGigE29",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet116",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "5,6,7,8",
//             "alias": "hundredGigE30",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet120",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "9,10,11,12",
//             "alias": "hundredGigE31",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         },
//         {
//             "name": "Ethernet124",
//             "operationStatus": "down",
//             "adminStatus": true,
//             "lanes": "13,14,15,16",
//             "alias": "hundredGigE32",
//             "speed": "100G",
//             "inOctets": "0",
//             "inUnicastPkts": "0",
//             "inBroadcastPkts": "0",
//             "inMulticastPkts": "0",
//             "inDiscards": "0",
//             "inErrors": "0",
//             "inUnknownProtos": "0",
//             "outOctets": "0",
//             "outUnicastPkts": "0",
//             "outBroadcastPkts": "0",
//             "outMulticastPkts": "0",
//             "outDiscards": "0",
//             "outErrors": "0",
//             "mtu": "9100",
//             "interfaceType": null,
//             "autoNegotiate": null,
//             "fec": null,
//             "description": "",
//             "lagValue": null,
//             "sourcePortLabel": null,
//             "breakoutMode": "1x100G",
//             "supportedSpeeds": [
//                 "40G",
//                 "100G"
//             ],
//             "isLicensed": true
//         }
//     ],
//     "piuList": null,
//     "portChannelDTOList": [
//         {
//             "name": "PortChannel2",
//             "adminStatus": "up",
//             "memberPorts": [],
//             "speed": "0"
//         }
//     ]
// }



  


useEffect(() => {
  dispatch(getInterfaceData(deviceIpAddress));
}, [deviceIpAddress, showModal]);



  const upCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "up"
  )?.length;

  const downCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "down"
  )?.length;


  const speeds = interfaceDataSet?.interfaceList?.map((interfaces) =>
    interfaces?.speed?.toLowerCase()
  );

  const speedCounts = speeds?.reduce((acc, speed) => {
    acc[speed] = (acc[speed] || 0) + 1;
    return acc;
  }, {});

  const toggleRightColumn = () => {
    setRightColumn(!rightColumn);
  };

  const chosenDeviceInfo = (event, deviceInfo) => {
    setInterfaceData([]);
    setShowDeviceSelection(false);
    setDeviceInfo(deviceInfo);
    dispatch(getInterfaceData(deviceIpAddress));
  };

  useEffect(() => {
    dispatch(getInterfaceData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);

  useEffect(() => {
    setInterfaceData(interfaceDataSet?.interfaceList);
    setInterfaceDataSearch(interfaceDataSet?.interfaceList);
    setPiuInterfaceData(interfaceDataSet?.piuList);
    setportChannelData(interfaceDataSet?.portChannelDTOList);
    setPortchannelDataSearch(interfaceDataSet?.portChannelDTOList);

    // Apply search filter if there's a search value
    if (searchValue) {
      searchByDeviceId(searchValue);
    }
  }, [interfaceDataSet, showModal]);

  const [interfaceNodes, ups, downs] = [
    interfaceDataSet?.interfaceList?.length + interfaceDataSet?.piuList?.length,
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "up"
    ),
    interfaceDataSet?.interfaceList?.filter(
      (interfaces) => interfaces.operation_status?.toLowerCase() === "down"
    ),
  ];

  const searchByDeviceId = (val) => {
    setSearchValue(val);
    if (!val) {
      setInterfaceData(interfaceDataSearch);
      setportChannelData(portchannelSearch);
    } else {
      val = val.toLowerCase();
      setInterfaceData(
        interfaceDataSearch?.filter((device) =>
          device.name.toLowerCase().includes(val)
        )
      );
      setportChannelData(
        portchannelSearch?.filter((device) =>
          device.name.toLowerCase().includes(val)
        )
      );
    }
  };

  const NoInterface =
    !interfaceDataSet?.interfaceList ||
    interfaceDataSet.interfaceList.length === 0;

  // Ensure speedCounts is defined and has values
  const hasSpeedCounts = speedCounts && Object.keys(speedCounts).length > 0;

// Helper function to split array into chunks
const chunk = (array, size) => {
  const chunked = [];
  for (let i = 0; i < array.length; i += size) {
    chunked.push(array.slice(i, i + size));
  }
  return chunked;
};

  return (
    <React.Fragment>
      <ToastContainer />
      <div>

        <>
          <Row className="mb-3 pb-1">
            <Col xs={12}>
              <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                <div className="flex-grow-1">
                 
                </div>
                <div className="mt-3 mt-lg-0">
                  <form action="#">
                    <Row className="g-3 mb-0 align-items-center">
                     
                      <div className="col-auto"></div>
                      <div className="col-auto">
                        <Col className="col-sm">
                          <div className="d-flex justify-content-sm-end">
                            <div className="search-box ms-2">
                              <input
                                type="text"
                                className="form-control search"
                                placeholder="Search Interface Name"
                                id="searchdevicelist"
                                value={searchValue}
                                onChange={(e) =>
                                  searchByDeviceId(e.target.value)
                                }
                              />
                              <i className="ri-search-line search-icon"></i>
                            </div>
                          </div>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="searchdevicelist"
                          >
                            Give Interface Name to search
                          </UncontrolledTooltip>
                        </Col>
                      </div>
                      <div className="col-auto">
                        <button
                          type="button"
                          className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                          onClick={() => {
                            dispatch(getInterfaceData(deviceIpAddress));
                            setSearchValue("");
                          }}
                          id="tooltipBottom"
                        >
                          <i className="ri-refresh-line"></i>
                        </button>
                        <UncontrolledTooltip
                          placement="bottom"
                          target="tooltipBottom"
                        >
                          Refresh
                        </UncontrolledTooltip>
                      </div>
                    </Row>
                  </form>
                </div>
              </div>
            </Col>
          </Row>
   
        </>
 
        <>
          {deviceVersion === "goldstone" && (
            <>
              {piuInterfaceData && piuInterfaceData?.length !== 0 && (
                <div className="mb-5">
                  <h1 style={{ paddingLeft: "15px" }}>
                    <b>Transponder</b>
                  </h1>
                  {/* Other transponder content */}
                </div>
              )}
              <div
                className="d-flex flex-wrap gap-3 justify-content-around px-2"
                style={{ minWidth: "218px !important" }}
              >
                {InterfaceDataLoading ? (
                  [...Array(4)].map((_, index) => (
                    <Placeholder key={index} animation="glow" className="m-2">
                      <Placeholder style={{ width: '110px', height: '70px' }} />
                    </Placeholder>
                  ))
                ) : (
                  (piuInterfaceData || []).map((piu) => {
                    return (
                      <div
                        key={piu?.name}
                        className="border border-dark rounded-3 d-flex align-items-center p-2 interfaces-list"
                        // style={{
                        //   backgroundColor: '#ffffff',
                        //   transition: 'background-color 0.3s ease',
                        //   ':hover': {
                        //     backgroundColor: 'red',
                        //   }
                        // }}
                        onClick={() => {
                          setGoldstoneModalProps(piu);
                          setModalProps({ section: deviceVersion });
                          setDeviceID(deviceIpAddress);
                          setShowModal(true);
                        }}
                      >
                        <span className="ps-2">
                        <b>{/* <h5>{piu?.name}</h5> */}</b>
                        </span>
                        <div className="d-flex align-items-center flex-column justify-content-between">
                        <img src={QSPF} width={110} height={70}  style={{cursor:"pointer"}} />
                          <div className="text-center">
                            <h5>{piu?.name}</h5>
                          {/* <p className="mb-0">&nbsp;</p> */}
                        </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <hr />
              </div>
            </>
          )}
         
         
         {InterfaceDataLoading ? <Loadersm /> :
            <div className="d-flex flex-wrap gap-2 mb-3"  style={{
              paddingRight: '25px',
              paddingLeft: '25px',
              display: 'grid',
              gap: '12px',
              gridTemplateColumns: 'repeat(15, 1fr)',
            }}>
              {InterfaceDataLoading ? (
                [...Array(8)].map((_, index) => (
                  <Placeholder key={index} animation="glow" className="m-2">
                    <Placeholder style={{ width: '70px', height: '70px' }} />
                  </Placeholder>
                ))
              ) : (
                (interfaceData || []).map((interfaces,index) => {
                  return (<>

                    <div
                      key={`${interfaces?.name}-${interfaces?.operationStatus}`}
                      onClick={() => {
                        if (interfaces?.isLicensed == true) {
                          //dispatch(getInterfaceData(deviceIpAddress));
                          setGoldstoneModalProps(interfaces);
                          setModalProps({ section: deviceVersion });
                          setDeviceID(deviceIpAddress);
                          setShowModal(true);
                          setDeviceID(deviceIpAddress)
                        } else {
                          toast.warning("License Required.", {
                            autoClose: 1000 // Display for 3 seconds
                          });
                        }
                      }}
                       className="emptydiv"
                    >
                      <div style={{cursor:'pointer'}}>
                        <img
                          src={
                            interfaces?.adminStatus === false
                              ? PortDOWN
                              : interfaces?.adminStatus === true && interfaces?.operationStatus === "down"
                                ? PortRED
                                : interfaces?.adminStatus === true && interfaces?.operationStatus === "up"
                                  ? PortUP
                                  : PortDOWN  // default fallback
                          }
                          width={40}
                          height={40}
                          alt={`Port ${interfaces?.operationStatus}`}
                        />
                        <div className="text-center" style={{color:'initial',fontSize:'10px'}}>
                          <p className="mb-0">{(interfaces?.name)?.replace("Ethernet", "E")}&nbsp;<span style={{fontSize:'8px',color:`${interfaces?.speed === "25G" ? "green": "orange"}`}}>{interfaces?.speed}</span>
                          </p>
                        </div>
                      </div>
                      
                     
                    </div>
                  </>
                  );
                })
              )}
              <div>
            {InterfaceDataLoading ? (
              [...Array(4)].map((_, index) => (
                <Placeholder key={index} animation="glow" className="m-2">
                  <Placeholder style={{ width: '70px', height: '70px' }} />
                </Placeholder>
              ))
            ) : (
              (portChannelData || []).map((portchannel) => {
                return (
                  <div
                    key={portchannel}
                    onClick={() => {
                      // dispatch(
                      //   getInterfaceConfigDatas({
                      //     deviceId: deviceIpAddress,
                      //     : portchannel?.name,
                      //   })
                      // );
                      setGoldstoneModalProps(portchannel);
                      setModalProps({ portchannel, section: "portchannel" });
                      setDeviceID(deviceIpAddress);
                      setShowModal(true);
                      setDeviceID(deviceIpAddress);
                    }}
                  >
                    <div style={{cursor:'pointer'}}>
                      <img
                        src={
                          portchannel?.adminStatus?.toLowerCase() === "up"
                            ? PortUP
                            : PortDOWN
                        }
                        width={40}
                        height={40}
                      />
                      <div className="text-center" style={{color:'initial',fontSize:'10px'}}>
                          <p className="mb-0">{(portchannel?.name)?.replace("PortChannel", "PC")}
                          </p>
                        </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
            </div>
          }

 <div className="mb-12">
            <>
              {!NoInterface && (
                <Row>
                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Interface OperationStatus{" "}
                            <i
                              className="ri-information-line"
                              id="hardwareDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody className="d-flex justify-content-center align-items-center">
                        {InterfaceDataLoading ? (
                          <Placeholder animation="glow">
                            <Placeholder className="rounded-circle" style={{height: '200px', width: '200px'}} />
                          </Placeholder>
                        ) : (
                          <SimplePie
                            dataColors='["--vz-success", "--vz-danger"]'
                            label={["Up", "Down"]}
                            value={[upCount, downCount]}
                          />
                        )}
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="hardwareDistribution"
                        innerClassName="tooltip-style"
                      >
                        Interface Status
                      </UncontrolledTooltip>
                    </Card>
                  </Col>

                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Speed Distribution{" "}
                            <i
                              className="ri-information-line"
                              id="speedDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody className="d-flex justify-content-center align-items-center">
                        {InterfaceDataLoading ? (
                          <Placeholder animation="glow">
                            <Placeholder className="rounded-circle" style={{ height: '200px', width: '200px' }} />
                          </Placeholder>
                        ) : hasSpeedCounts ? (
                          <SimplePie
                            dataColors='["--vz-info", "--vz-success", "--vz-warning", "--vz-danger"]'
                            label={Object.keys(speedCounts)}
                            value={Object.values(speedCounts)}
                          />
                        ) : (
                          <p>No data available</p>
                        )}
                      </CardBody>
                      <UncontrolledTooltip
                        placement="bottom"
                        target="speedDistribution"
                        innerClassName="tooltip-style"
                      >
                        Distribution of hardware speeds
                      </UncontrolledTooltip>
                    </Card>
                  </Col>
                </Row>
              )}
            </>
          </div>

          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            modalProps={modalProps}
            goldstonemodalProps={goldstonemodalProps}
            deviceID={deviceID}
            // configuringMap={configuringMap}
            // configuringRule={configuringRule}
          />
        </>
     
      </div>
      <div>
   

        <>
      
       

          <Modals
            showModal={showModal}
            setShowModal={setShowModal}
            modalProps={modalProps}
            goldstonemodalProps={goldstonemodalProps}
            deviceID={deviceID}
          />
        </> 
      </div>
    </React.Fragment>
  );
};

export default Interface;

