import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { getInterfacesConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { Modals } from "../../../Layer/XConnect/Modal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import "../XConnect/App.css";
import PortUP from "../../../../assets/images/device/port-green.png";
import PortDOWN from "../../../../assets/images/device/port-red.png";
import QSPF from "../../../../assets/images/device/qspf.png";
import { useParams } from "react-router-dom";
import { SimplePie } from "../../../Charts/PieCharts";
import { toast } from 'react-toastify';
import { AiOutlineConsoleSql } from "react-icons/ai";
const Interface = (props) => {
  document.title =
    "" + process.env.REACT_APP_NMS == "DPB_MODE_NMS"
      ? "PM-NMS"
      : "DPB-NMS" + " | Interface";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  //const deviceVersion = useParams().osVersion;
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
 
   const deviceVersion = "OCTEONTX"

  //redux data
  const interfaceDataSet = useSelector(
    (state) => state.AdvancedPP_reducer?.pro_getinterfaceconfig
  );
const interfacephy = {
    "Interface Id": {
        "IG48": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG49": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG46": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG47": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG51": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG52": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG50": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG11": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG55": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG12": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG56": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG53": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG10": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG54": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG37": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG38": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG35": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG36": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG39": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG40": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG41": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG44": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG45": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG42": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG43": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG26": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG27": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG24": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG25": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG28": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG29": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG1": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG3": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG2": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG5": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG4": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG7": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG30": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG6": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG9": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG8": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Full",
                "Speed": 10000,
                "MTU": 1536
            },
            "Port Type": "panel port"
        },
        "IG33": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG34": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG31": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG32": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG15": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG59": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG16": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG13": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": 9194
            },
            "Port Type": "panel port"
        },
        "IG57": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG14": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG58": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG19": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG17": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": 9194
            },
            "Port Type": "panel port"
        },
        "IG18": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG62": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG63": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG60": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG61": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG22": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG23": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG20": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG64": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        },
        "IG21": {
            "Port Info": {
                "Link Status": "down",
                "Duplex": "Unknown",
                "Speed": "Unknown",
                "MTU": "Unknown"
            },
            "Port Type": "panel port"
        }
    }
}  
const interfaceDataSet2 = {
  "Interface Id": {
      "IG48": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "48",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG49": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "49",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG46": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "46",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG47": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "47",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG51": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "51",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG52": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "52",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG50": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "50",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG11": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "11",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG55": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "55",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG12": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "12",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG56": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "56",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG53": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "53",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG10": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "10",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG54": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "54",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG37": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "37",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG38": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "38",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG35": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "35",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG36": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "36",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG39": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "39",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG40": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "40",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG41": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "41",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG44": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "44",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG45": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "45",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG42": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "42",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG43": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "43",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG26": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "26",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG27": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "27",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG24": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "24",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG25": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "25",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG28": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "28",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG29": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "29",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG1": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "1",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG3": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "3",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG2": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "2",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG5": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "5",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG4": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "4",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG7": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "7",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG30": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "30",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG6": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "6",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG9": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "9",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG8": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "8",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG33": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "33",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG34": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "34",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG31": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "31",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG32": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "32",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG15": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "15",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG59": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "59",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG16": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "16",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG13": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "13",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG57": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "57",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG14": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "14",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG58": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "58",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG19": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "19",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG17": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "17",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG18": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "18",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG62": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "62",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG63": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "63",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG60": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "60",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG61": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "61",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG22": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "22",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG23": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "23",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG20": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "20",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG64": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "64",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      },
      "IG21": {
          "Alias": "",
          "Admin Status": 1,
          "Deduplication Enable": "0",
          "Ignore L5 Node": "0",
          "Interface Type": "normal",
          "Vid Traf Identification Enable": "0",
          "Port List": [],
          "Ingress Config": {
              "Acl Rule Group": "21",
              "Decode Vxlan Port": [],
              "Default Action ID": 0,
              "Tuple Mode": 0,
              "Vlan Access List": "0",
              "Rule Group": "1",
              "Rule To Action": "0",
              "Accept No Vlan": "true"
          },
          "IP Reass Config": {
              "Ip Reass Cosourcing Drop": "0",
              "Ip Reass Output Enable": "0",
              "Ip Reass Layers": "2"
          },
          "Tcp Encap Config": {
              "Listen Port": "0",
              "Passthrough Intf": "",
              "Passthrough Server Id": "0",
              "Server On": "false"
          },
          "Tcp Reass Config": {
              "Inner Enable": "0",
              "Outer Enable": "0"
          },
          "Tcpip Stack Config": {
              "Mac Addrress": "00:00:00:00:00:00",
              "Server Ip List": "[]",
              "Tcpip Stack On": "false"
          },
          "Deduplication Config": null,
          "Egress Config": {
              "Add Vlan Id": ""
          },
          "mac": "",
          "ipv4_addr": "",
          "ipv6_addr": "",
          "ipv4_gateway": "",
          "ipv6_gateway": "",
          "ipaddr_mask": "",
          "arp_send_flag": "0",
          "neighbor_discover_flag": "0",
          "port_id": ""
      }
  }
}
const interfaceDataSet_dummy = {
  "interfaceList": [
      {
          "name": "Ethernet1",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "57",
          "alias": "Eth1",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet2",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "58",
          "alias": "Eth2",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet3",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "59",
          "alias": "Eth3",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet4",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "60",
          "alias": "Eth4",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet5",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "61",
          "alias": "Eth5",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet6",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "62",
          "alias": "Eth6",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet7",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "63",
          "alias": "Eth7",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet8",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "64",
          "alias": "Eth8",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet9",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "1",
          "alias": "Eth9",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet10",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "2",
          "alias": "Eth10",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet11",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "3",
          "alias": "Eth11",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet12",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "4",
          "alias": "Eth12",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet13",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "5",
          "alias": "Eth13",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet14",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "6",
          "alias": "Eth14",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet15",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "7",
          "alias": "Eth15",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet16",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "8",
          "alias": "Eth16",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet17",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "13",
          "alias": "Eth17",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet18",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "14",
          "alias": "Eth18",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet19",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "15",
          "alias": "Eth19",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet20",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "16",
          "alias": "Eth20",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet21",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "21",
          "alias": "Eth21",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet22",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "22",
          "alias": "Eth22",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet23",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "23",
          "alias": "Eth23",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet24",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "24",
          "alias": "Eth24",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet25",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "29",
          "alias": "Eth25",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet26",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "30",
          "alias": "Eth26",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet27",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "31",
          "alias": "Eth27",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet28",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "32",
          "alias": "Eth28",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet29",
          "operationStatus": "up",
          "adminStatus": true,
          "lanes": "33",
          "alias": "Eth29",
          "speed": "10G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "572184",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "2237",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet30",
          "operationStatus": "up",
          "adminStatus": true,
          "lanes": "34",
          "alias": "Eth30",
          "speed": "10G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "572505",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "2239",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet31",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "35",
          "alias": "Eth31",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet32",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "36",
          "alias": "Eth32",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet33",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "41",
          "alias": "Eth33",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet34",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "42",
          "alias": "Eth34",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet35",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "43",
          "alias": "Eth35",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet36",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "44",
          "alias": "Eth36",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet37",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "49",
          "alias": "Eth37",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet38",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "50",
          "alias": "Eth38",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet39",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "51",
          "alias": "Eth39",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet40",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "52",
          "alias": "Eth40",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet41",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "65",
          "alias": "Eth41",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet42",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "66",
          "alias": "Eth42",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet43",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "67",
          "alias": "Eth43",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet44",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "68",
          "alias": "Eth44",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet45",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "69",
          "alias": "Eth45",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet46",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "70",
          "alias": "Eth46",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet47",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "71",
          "alias": "Eth47",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet48",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "72",
          "alias": "Eth48",
          "speed": "25G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x25G",
          "supportedSpeeds": [
              "1G",
              "10G",
              "25G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet49",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "85,86,87,88",
          "alias": "Eth49",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet53",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "77,78,79,80",
          "alias": "Eth50",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet57",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "97,98,99,100",
          "alias": "Eth51",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet61",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "93,94,95,96",
          "alias": "Eth52",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet65",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "113,114,115,116",
          "alias": "Eth53",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet69",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "105,106,107,108",
          "alias": "Eth54",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet73",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "121,122,123,124",
          "alias": "Eth55",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      },
      {
          "name": "Ethernet77",
          "operationStatus": "down",
          "adminStatus": true,
          "lanes": "125,126,127,128",
          "alias": "Eth56",
          "speed": "100G",
          "inOctets": "0",
          "inUnicastPkts": "0",
          "inBroadcastPkts": "0",
          "inMulticastPkts": "0",
          "inDiscards": "0",
          "inErrors": "0",
          "inUnknownProtos": "0",
          "outOctets": "0",
          "outUnicastPkts": "0",
          "outBroadcastPkts": "0",
          "outMulticastPkts": "0",
          "outDiscards": "0",
          "outErrors": "0",
          "mtu": "9100",
          "interfaceType": null,
          "autoNegotiate": null,
          "fec": null,
          "description": "",
          "lagValue": null,
          "sourcePortLabel": null,
          "breakoutMode": "1x100G",
          "supportedSpeeds": [
              "40G",
              "100G"
          ],
          "isLicensed": true
      }
  ],
  "piuList": null,
  "portChannelDTOList": []
}
  const upCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "up"
  )?.length;

  const downCount = interfaceDataSet?.interfaceList?.filter(
    (interfaces) => interfaces?.operationStatus?.toLowerCase() === "down"
  )?.length;

  //(getInterfacesConfigData !== undefined && getInterfacesConfigData.length >= 0)
  const interfaceDataAdvance = (interfaceDataSet !== undefined || interfaceDataSet.length >= 0)? interfaceDataSet["Interface Id"] : [];
    
  // Initialize counters

  // Iterate over the interfaces and count Admin Status
  var total_interface  = 0
  if(interfaceDataAdvance != undefined){
    total_interface = Object.values(interfaceDataAdvance).length
  }
  const { activeCount, inactiveCount } = Object.values(( interfaceDataAdvance!= undefined ?  interfaceDataAdvance : [])).reduce((acc, curr, index) => {
    if (curr["Admin Status"] === 1) {
        acc.activeCount++;
    } else {
        acc.inactiveCount++;
    }
      return acc;
    
}, { activeCount: 0, inactiveCount: 0 });
console.log(interfaceDataAdvance)
const interfaceStatus = Object.entries( interfaceDataAdvance!= undefined ?  interfaceDataAdvance : [{}]).map(([name, details]) => ({
  name,
  alias:details["Alias"],
  adminStatus: details["Admin Status"],
  Deduplication_Enable:details["Deduplication Enable"],
  Ignore_L5_Node:details["Ignore L5 Node"],
  Interface_Type:details["Interface Type"],
  Vid_Traf_Identification_Enable:parseInt(details["Vid Traf Identification Enable"]),
  mac:details["mac"],
  ipv4_addr:details["ipv4_addr"],
  ipv6_addr:details["ipv6_addr"],
  ipv4_gateway:details["ipv4_gateway"],
  ipv6_gateway:details["ipv6_gateway"],
  ipaddr_mask:details["ipaddr_mask"],
  arp_send_flag:details["arp_send_flag"],
  neighbor_discover_flag:details["neighbor_discover_flag"],
  port_id:details["port_id"],
  Deduplication_Config:details["Deduplication Config"],
  Acl_Rule_Group:details?.["Ingress Config"]?.["Acl Rule Group"] || null,
  Decode_Vxlan_Port:details?.["Ingress Config"]?.["Decode Vxlan Port"] || null,
  Default_Action_ID:details?.["Ingress Config"]?.["Default Action ID"] || null,
  Tuple_Mode:details?.["Ingress Config"]?.["Tuple Mode"] || null,
  Vlan_Access_List:details?.["Ingress Config"]?.["Vlan Access List"] || null,
  Rule_Group:details?.["Ingress Config"]?.["Rule Group"] || null,
  Rule_To_Action:details?.["Ingress Config"]?.["Rule To Action"] || null,
  Accept_No_Vlan:details["Ingress Config"]?.["Accept No Vlan"] || null,
  Ip_Reass_Cosourcing_Drop:details?.["IP Reass Config"]?.["Ip Reass Cosourcing Drop"] || null,
  Ip_Reass_Output_Enable:details?.["IP Reass Config"]?.["Ip Reass Output Enable"] || null,
  Ip_Reass_Layers:details?.["IP Reass Config"]?.["Ip Reass Layers"] || null,
  Listen_Port:details?.["Tcp Encap Config"]?.["Listen Port"] || null,
  Passthrough_Intf:details?.["Tcp Encap Config"]?.["Passthrough Intf"] || null,
  Passthrough_Server_Id:details?.["Tcp Encap Config"]?.["Passthrough Server Id"] || null,
  Server_On:details?.["Tcp Encap Config"]?.["Server On"] || null,
  Inner_Enable:details?.["Tcp Reass Config"]?.["Inner Enable"] || null,
  Outer_Enable:details?.["Tcp Reass Config"]?.["Outer Enable"] || null,
  Mac_Addrress:details?.["Tcpip Stack Config"]?.["Mac Addrress"] || null,
  Server_Ip_List:details?.["Tcpip Stack Config"]?.["Server Ip List"] || null,
  Tcpip_Stack_On:details?.["Tcpip Stack Config"]?.["Tcpip Stack On"] || null,
  Add_Vlan_Id:details?.["Egress Config"]?.["Add Vlan Id"] || null

}));

console.log(interfaceStatus)

  // const speedRanges = {
  //   "Less than 1 kbps - 1 Mbps": 0,
  //   "1 Mbps - 1 Gbps": 0,
  //   "1 Gbps - 1 Tbps": 0,
  //   "Others": 0,
  // };

  // interfaceDataSet.interfaceList.forEach((interfaces) => {
  //   const speed = interfaces.speed;
  //   if (speed) {
  //     const numericSpeed = parseFloat(speed); // Extract the numeric value from the speed
  //     const lowerCaseSpeed = speed?.toLowerCase(); // Convert to lowercase for case-insensitive comparison
  //     if (numericSpeed < 1) {
  //       speedRanges["Less than 1 kbps - 1 Mbps"]++;
  //     } else if (numericSpeed >= 1 && numericSpeed < 1000) {
  //       speedRanges["1 Mbps - 1 Gbps"]++;
  //     } else if (numericSpeed >= 1000 && numericSpeed < 1000000) {
  //       speedRanges["1 Gbps - 1 Tbps"]++;
  //     } else {
  //       speedRanges["Others"]++;
  //     }
  //   } else {
  //     speedRanges["Others"]++;
  //   }
  // });


  const speeds2 = Object.values(interfacephy["Interface Id"]).map(interfacephy => interfacephy["Port Info"]["Speed"] != "Unknown" ? (interfacephy["Port Info"]["Speed"]/1000)+"G" : "Unknown");
  const linkstatus = Object.values(interfacephy["Interface Id"]).map(interfacephy =>  interfacephy["Port Info"]["link_status"]) ;

  

  const speedCounts2 = speeds2?.reduce((acc, speed) => {
    acc[speed] = (acc[speed] || 0) + 1;
    return acc;
  }, {});

  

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
    dispatch(getInterfacesConfigData(deviceIpAddress));
  };

  useEffect(() => {
    dispatch(getInterfacesConfigData(deviceIpAddress));
  }, [deviceIpAddress, showModal]);

  // useEffect(() => {
  //   setInterfaceData(interfaceDataSet?.interfaceList);
  //   setInterfaceDataSearch(interfaceDataSet?.interfaceList);
  //   setPiuInterfaceData(interfaceDataSet?.piuList);
  //   setportChannelData(interfaceDataSet?.portChannelDTOList);
  //   setPortchannelDataSearch(interfaceDataSet?.portChannelDTOList);
  // }, [interfaceDataSet, showModal]);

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
    !interfaceStatus ||
    interfaceStatus.length === 0;


  return (
    <React.Fragment>
      <ToastContainer />
      <div>
        {/* {showDeviceSelection ? (
          <Container fluid>
            <Row>
              <Col className="col-xxl-12 order-xxl-0 order-first">
                <Row>
                  <Devices
                    showDeviceSelection={showDeviceSelection}
                    setShowDeviceSelection={setShowDeviceSelection}
                    filterDevice={filterDevice}
                    chosenDeviceInfo={chosenDeviceInfo}
                  />
                </Row>
              </Col>
            </Row>
          </Container>
        ) : (
          ""
        )} */}

        {/* {!showDeviceSelection ? ( */}
        <>
          <Row className="mb-3 pb-1">
            <Col xs={12}>
              <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                <div className="flex-grow-1">
                  {/* <p className="text mb-0 fs-16">
                18 <i className="ri-arrow-up-line fs-20 text-success"></i>, 7
                <i className="ri-arrow-down-line fs-20 text-danger"></i>
              </p> */}
                </div>
                <div className="mt-3 mt-lg-0">
                  <form action="#">
                    <Row className="g-3 mb-0 align-items-center">
                      {/* <div className="col-sm-auto">
                    <div className="input-group">
                      <Flatpickr
                        className="form-control border-0 dash-filter-picker shadow"
                        options={{
                          mode: "range",
                          dateFormat: "d M, Y",
                          defaultDate: ["01 Jan 2022", "31 Jan 2022"],
                        }}
                      />
                      <div className="input-group-text bg-primary border-primary text-white">
                        <i className="ri-calendar-2-line"></i>
                      </div>
                    </div>
                  </div> */}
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
                          onClick={(deviceInfo) =>
                            dispatch(getInterfacesConfigData(deviceIpAddress))
                          }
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
          {/* <div className="d-flex justify-content-end px-5 ">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowDeviceSelection(true);
                  setInterfaceData([]);
                }}
              >
                Choose Device
              </Button>
            </div> */}
        </>
        {/* ) : (
          ""
        )} */}
        {/* {interfaceDataSet?.interfaceList?.length > 0 && !showDeviceSelection ? ( */}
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
                {(piuInterfaceData || []).map((piu) => {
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
                })}
                <hr />
              </div>
            </>
          )}
          {interfaceStatus && interfaceStatus.length !== 0 && (
            <div className="mb-5">
              <h1 style={{ paddingLeft: "15px", marginTop: "-80px" }}>
                <span
                  style={{
                    position: "absolute",
                    marginTop: "35px",
                    fontSize: "14px",
                    fontWeight: "bold",
                    color: "#777777",
                  }}
                >
                  Interfaces in the device. click on interface to add/modify{" "}
                  <br></br>configurations such as admin-state, MTU,
                  speed,etc....
                </span>
                <b>Interface</b>
              </h1>
            </div>
          )}
          <div className="mb-12">
            <>
              {!NoInterface && (
                <Row>
                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Interface Admin Status{" "}
                            <i
                              class="ri-information-line"
                              id="hardwareDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <SimplePie
                          dataColors='["--vz-success", "--vz-danger"]'
                          label={["Up", "Down"]}
                          value={[activeCount, inactiveCount]}
                        />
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
                  {/* <Col lg={4}>
          <Card className="border border-3 rounded-3">
            <CardHeader>
              <div className="d-flex justify-content-between">
                <span className="card-title mb-0">
                  Speed Bandwidth Distribution{" "}
                  <i class="ri-information-line" id="speedDistribution"></i>
                </span>
              </div>
            </CardHeader>
            <CardBody>
              <SimplePie
                dataColors='["--vz-dark", "--vz-success", "--vz-primary", "--vz-danger"]'
                label={Object.keys(speedRanges)}
                value={Object.values(speedRanges)}
              />
            </CardBody>
            <UncontrolledTooltip
              placement="bottom"
              target="speedDistribution"
              innerClassName="tooltip-style"
            >
              Distribution of speed bandwidth
            </UncontrolledTooltip>
          </Card>
        </Col> */}

                  <Col lg={6}>
                    <Card className="border border-3 rounded-3">
                      <CardHeader>
                        <div className="d-flex justify-content-between">
                          <span className="card-title mb-0">
                            Speed Distribution{" "}
                            <i
                              class="ri-information-line"
                              id="speedDistribution"
                            ></i>
                          </span>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <SimplePie
                          dataColors='["--vz-info", "--vz-success", "--vz-warning", "--vz-danger"]'
                          label={Object?.keys(speedCounts2)}
                          value={Object?.values(speedCounts2)}
                        />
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
          <div className="d-flex flex-wrap gap-3 justify-content-around px-2">
            {(interfaceStatus || []).map((interfaces) => {
              return (
                <div
                  key={`${interfaces?.name}-${interfaces?.adminStatus}`}
                  // className=" interfaces-list"
                  onClick={() => {
                    
                    // dispatch(
                    //   getInterfaceConfigDatas({
                    //     deviceId: deviceIpAddress,
                    //     interfaceName: interfaces.name,
                    //   })
                    // );




                    // if(interfaces?.isLicensed == true){                    
                    //   dispatch(getInterfacesConfigData(deviceIpAddress));
                    //   setGoldstoneModalProps(interfaces);
                    //   setModalProps({ section: deviceVersion });
                    //   setDeviceID(deviceIpAddress);
                    //   setShowModal(true);
                    //   setDeviceID(deviceIpAddress)
                    // }else{
                    //   toast.warning("License Required.", {
                    //     autoClose: 1000 // Display for 3 seconds
                    // });
                    // }


                    dispatch(getInterfacesConfigData(deviceIpAddress));
                    setGoldstoneModalProps(interfaces);
                    setModalProps({ section: deviceVersion });
                    setDeviceID(deviceIpAddress);
                    setShowModal(true);
                    setDeviceID(deviceIpAddress)




                  }}
                >
                  <div className="d-flex align-items-center flex-column justify-content-between">
                    {/* {interfaces?.operationStatus?.toLowerCase() === "up" ? (
                      <img src={PortUP} width={70} height={70} style={{cursor:"pointer",opacity:(interfaces?.isLicensed == true)? "1" : "0.2"}} />
                    ) : (
                      <img src={PortDOWN} width={70} height={70} style={{cursor:"pointer",opacity:(interfaces?.isLicensed == true) ? "1" : "0.2"}}  />
                    )}
                    <div className="text-center">
                      <p className="mb-0">
                        <strong>{interfaces?.name}</strong>
                      </p>
                       <p
                        className={`mb-0 ${
                          interfaces?.speed?.toLowerCase().includes("mbps")
                            ? "mbps-color"
                            : interfaces?.speed?.toLowerCase().includes("kbps")
                            ? "kbps-color"
                            : interfaces?.speed?.toLowerCase().includes("gbps")
                            ? "gbps-color"
                            : "primary-color"
                        }`}
                        style={{
                          color: interfaces?.speed
                            ?.toLowerCase()
                            .includes("mbps")
                            ? "#0096FF"
                            : interfaces?.speed?.toLowerCase().includes("kbps")
                            ? "#3A98B9"
                            : interfaces?.speed?.toLowerCase().includes("gbps")
                            ? "#BA704F"
                            : "inherit",
                        }}
                      >
                        <strong>{interfaces?.speed}</strong>
                      </p> 
                      <p className="mb-0">&nbsp;</p>
                    </div> */}

              
                
                  <div className="d-flex align-items-center flex-column justify-content-between" >
                    {interfaces?.adminStatus === 1 ? <>
                       <img src={PortUP} width={70} height={70} style={{cursor:"pointer"}} /> {/*,opacity:(interfaces?.isLicensed == true)? "1" : "0.2" */}
                    
                    </> : <>
                    <img src={PortDOWN} width={70} height={70} style={{cursor:"pointer"}}  />{/*,opacity:(interfaces?.isLicensed == true)? "1" : "0.2" */}
                    
                    </>}
                    <div className="text-center">
                      <p className="mb-0">
                        <strong>{interfaces?.name} </strong>
                      </p>
                      </div>
                    </div>
                 
               



                  </div>
                </div>
              );
            })}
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
        {/* ) : (
          ""
        )} */}
      </div>
      <div>
        <>
          {/* <Row className="mb-3 pb-1">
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
                          onClick={(deviceInfo) =>
                            dispatch(getInterfacesConfigData(deviceInfo?.deviceId))
                          }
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
          </Row> */}
          {/* <div className="d-flex justify-content-end px-5 ">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowDeviceSelection(true);
                  setInterfaceData([]);
                }}
              >
                Choose Device
              </Button>
            </div> */}
        </>

        <>
          {/* {portChannelData && portChannelData.length !== 0 && (
            <div className="mb-5">
              <h1 style={{ paddingLeft: "15px", marginTop: "-80px" }}>
                <span
                  style={{
                    position: "absolute",
                    marginTop: "35px",
                    fontSize: "14px",
                    fontWeight: "bold",
                    color: "#777777",
                  }}
                >
                  Interfaces in the device. click on Portchannel
                  to add/modify <br></br>configurations such as admin-state,
                  MTU, speed,etc...
                </span>
                <b>Portchannel</b>
              </h1>
            </div>
          )} */}
          <div className="d-flex flex-wrap gap-3 justify-content-around px-2">
            {(portChannelData || []).map((portchannel) => {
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
                  <div className="d-flex align-items-center flex-column justify-content-between">
                    <img
                      src={
                        portchannel?.adminStatus?.toLowerCase() === "up"
                          ? PortUP
                          : PortDOWN
                      }
                      width={70}
                      height={70}
                    />
                    <div className="text-center">
                      <p className="mb-0">
                        <strong>{portchannel?.name}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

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
