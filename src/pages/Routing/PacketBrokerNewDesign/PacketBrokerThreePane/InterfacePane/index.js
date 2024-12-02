import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import SimpleBar from "simplebar-react";
import axios from "axios";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import { getActionData, getIngressConfigData } from "../../../../../store/AdvancedPacketBroker/action";
import { useAdvancedPacketBroker } from "../../../PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context";
import { Input, Card, CardBody, FormGroup, Label, Input as ReactstrapInput, Button, Badge, Spinner } from "reactstrap";
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../helpers/url_helper";
import { ReactComponent as Por } from '../../../../../assets/images/packetbroker/por.svg';
import { Container, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane, CardTitle, CardText, } from "reactstrap";
import { GoDotFill } from "react-icons/go";
import classnames from 'classnames';
import "react-toastify/dist/ReactToastify.css";
const InterfaceList = React.memo(function InterfaceList() {
    const { EditMap, setEditMap, selectedDevice, setSelectedDevice, setDeviceId, allNodes, removeInterfaceDuplicates, setSelectedDeviceOSVersion, selectedDeviceOSVersion } = useAdvancedPacketBroker();
    const [searchTerm, setSearchTerm] = useState("");
    const [deviceSearchTerm, setDeviceSearchTerm] = useState("");
    const [deviceList, setDeviceList] = useState([]);
    const [expandedDevices, setExpandedDevices] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [pageInput, setPageInput] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    const dispatch = useDispatch();


    // Find interface status
    const InterfaceStatus = (ethernet) => {
        const ethernetcheck = interfaceData?.find(iface => iface.name === ethernet);
        if (ethernetcheck) {
            return ethernetcheck.operationStatus;
        }

    }
    const [activeTab, setActiveTab] = useState('1');

    const toggle = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    const handleClick = (event, tabId) => {
        event.preventDefault(); // Prevent the default click behavior
        toggle(tabId); // Custom toggle function
    };

    const { interfaceData, portChannelData, InterfaceDataLoading } = useSelector((state) => ({
        interfaceData: state.Interface_reducer.interfaceData?.interfaceList,
        portChannelData: state.Interface_reducer.interfaceData?.portChannelDTOList,
        InterfaceDataLoading: state.Interface_reducer.InterfaceDataLoading,
    }), shallowEqual);
    const mapList = useSelector((state) => state.PacketProker_reducer?.mapList || []);
    const { pro_getinterfacephy123, pro_getinterfacephyLoading, pro_actionLoading, pro_getactiondata, pro_getingressgroupdata } = useSelector((state) => ({
        pro_getinterfacephyLoading: state.AdvancedPP_reducer.pro_getinterfacephyLoading,
        pro_getinterfacephy123: state.AdvancedPP_reducer.pro_getinterfacephy,
        pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
        pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
        pro_getinterfacestat: state?.AdvancedPP_reducer?.pro_getinterfacestat,
        pro_getingressgroupdata: state?.AdvancedPP_reducer?.pro_getingressgroupdata
    }));

    useEffect(() => {
        dispatch(getIngressConfigData("10.200.10.11"))
    }, [dispatch])
    console.log(pro_getingressgroupdata)
    const netdata = {
        "ingressId": {
            "IG48": {
                "Alias": "",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[48]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[49]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[46]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[47]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[51]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[52]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[50]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[11]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[55]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[12]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[56]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[53]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[10]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[54]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[37]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[38]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[35]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[36]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[39]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[40]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[41]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[44]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[45]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[42]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[43]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[26]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[27]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[24]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[25]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[28]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[29]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG1": {
                "Alias": "palc",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[1]",
                    "Decode Vxlan Port": [],
                    "Default Action ID": 12,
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG3": {
                "Alias": "group_2",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[3]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG2": {
                "Alias": "group_1",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [
                    "X1"
                ],
                "Ingress Config": {
                    "Acl Rule Group": "[2]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG5": {
                "Alias": "1",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[5]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG4": {
                "Alias": "group_9",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[4]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[7]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[30]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG6": {
                "Alias": "17",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[6]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[9]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[8]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[33]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[34]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[31]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[32]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[15]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[59]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[16]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[13]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[57]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[14]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[58]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[19]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            },
            "IG17": {
                "Alias": "group_17",
                "Admin Status": 1,
                "Deduplication Enable": "0",
                "Ignore L5 Node": "0",
                "Interface Type": "normal",
                "Vid Traf Identification Enable": "0",
                "Port List": [],
                "Ingress Config": {
                    "Acl Rule Group": "[17]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[18]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[62]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[63]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[60]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[61]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[22]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[23]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[20]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[64]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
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
                    "Acl Rule Group": "[21]",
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
                    "Listen Port": "",
                    "Passthrough Intf": "",
                    "Passthrough Server Id": "",
                    "Server On": ""
                },
                "Tcp Reass Config": {
                    "Inner Enable": "0",
                    "Outer Enable": "0"
                },
                "Tcpip Stack Config": {
                    "Mac Addrress": "",
                    "Server Ip List": null,
                    "Tcpip Stack On": ""
                },
                "Deduplication Config": null,
                "Egress Config": {
                    "Add Vlan Id": ""
                },
                "Mac": "",
                "Ipv4 Addr": "",
                "Ipv6 Addr": "",
                "Ipv4 Gateway": "",
                "Ipv6 Gateway": "",
                "Ipaddr Mask": "",
                "Arp Send Flag": "0",
                "Neighbor Discover Flag": "0",
                "Port Id": ""
            }
        }
    }
    const pro_getinterfacephy = pro_getingressgroupdata !== undefined ? pro_getingressgroupdata['ingressId'] : []

    const actionLists = []
    if (pro_getactiondata !== undefined && pro_getactiondata['Id'] !== undefined && !Array.isArray(pro_getactiondata)) {
        Object.keys(pro_getactiondata['Id']).map((idKey) => {
            actionLists.push(idKey)
        })
    }



    const fetchDevices = async (page = 1, deviceSearchId = "") => {
        setIsLoading(true);
        try {
            const requestBody = {
                pageNo: page,
                pageSize: 10,
                sortBy: "deviceId",
                sortOrder: "ASC",
                deviceId: deviceSearchId || null,
            };

            const response = await axios.post(
                `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
                requestBody
            );

            const devices = [...(response?.deviceListResponseDTO || []), ...(response?.deviceResponseDTO || [])];
            setDeviceList(devices);
            setTotalPages(Math.ceil(response?.totalSize / 10));
        } catch (error) {
            console.error("Error fetching device data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDevices(currentPage);
    }, [currentPage]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            fetchDevices(newPage);
        }
    };

    const handlePageInputChange = (e) => {
        setPageInput(e.target.value);
    };

    const handlePageInputSubmit = (e) => {
        e.preventDefault();
        const newPage = parseInt(pageInput);
        if (!isNaN(newPage) && newPage >= 1 && newPage <= totalPages) {
            handlePageChange(newPage);
        }
        setPageInput("");
    };

    const nodeLabels = useMemo(() => {
        const labels = [];
        if (!Array.isArray(allNodes)) {
            return labels;
        }
        const stack = [...allNodes];
        while (stack.length) {
            const current = stack.pop();
            if (current && typeof current === 'object') {
                if (current.label) {
                    labels.push(current.label);
                }
                Object.values(current).forEach(value => {
                    if (typeof value === 'object') {
                        stack.push(value);
                    }
                });
            }
        }
        return labels;
    }, [allNodes]);

    const onDragStart = useCallback((event, iface) => {
        const interfaceData = JSON.stringify(iface);
        event.dataTransfer.setData('application/reactflow', interfaceData);
        event.dataTransfer.effectAllowed = 'move';
    }, []);

    const handleSearch = useCallback((event) => {
        setSearchTerm(event.target.value);
    }, []);

    const handleDeviceSearch = useCallback((event) => {
        setDeviceSearchTerm(event.target.value);
    }, []);

    const handleDeviceSearchSubmit = useCallback((event) => {
        event.preventDefault();
        fetchDevices(1, deviceSearchTerm);
    }, [deviceSearchTerm]);

    const toggleDeviceExpansion = useCallback((deviceId) => {
        setExpandedDevices(prevState => ({
            ...prevState,
            [deviceId]: !prevState[deviceId]
        }));
    }, []);

    // Event on device select from leftside pannel
    const handleDefaultDeviceSelect = useCallback((deviceId, osVersion) => {
        //console.log(deviceId)
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
        setSelectedDeviceOSVersion(osVersion);
       

        if (deviceId) {
            if (osVersion === 'OCTEONTX') {
                dispatch(getIngressConfigData(deviceId));
                dispatch(getActionData({ "deviceId": deviceId }))
            } else {
                dispatch(getInterfaceData(deviceId));
            }
        }
    }, [dispatch, setSelectedDevice, setDeviceId, setSelectedDeviceOSVersion]);

    if (selectedDevice == null) {
        const firstDevice = deviceList.length != 0 ? deviceList[0] : [];
        //console.log(firstDevice.deviceId, firstDevice.osVersion)
        handleDefaultDeviceSelect(firstDevice.deviceId, firstDevice.osVersion)
        setEditMap(null);
    }


    const handleDeviceSelect = useCallback((deviceId, osVersion) => {
        //console.log(deviceId)
        setSelectedDevice(deviceId);
        setDeviceId(deviceId);
        setSelectedDeviceOSVersion(osVersion);

        if (deviceId) {
            if (osVersion === 'OCTEONTX') {
                dispatch(getIngressConfigData(deviceId));
            } else {
                dispatch(getInterfaceData(deviceId));
            }
        }
        // if(EditMap == null){
        //     if(mapList.length > 0) {            
        //         mapList.forEach((map, index) => {                
        //             if (index === 0) {
        //                 setEditMap(map);
        //             }
        //           });
        //     }
        // }

    }, [dispatch, EditMap, setEditMap, setSelectedDevice, setDeviceId, setSelectedDeviceOSVersion]);

    
    //console.log(pro_getinterfacephy)
    const filteredInterfaces = useMemo(() => {
        if (selectedDevice && deviceList.find(device => device.deviceId === selectedDevice)?.osVersion === 'OCTEONTX') {
            return Object.keys(pro_getinterfacephy || {})
                .filter(name => name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(name => ({ name }));
        }

        const licensedInterfaces = interfaceData?.filter(iface => iface.isLicensed) || [];
        const unlicensedInterfaces = interfaceData?.filter(iface => !iface.isLicensed) || [];
        const portChannels = portChannelData || [];
        let interfaces = [...licensedInterfaces, ...portChannels].filter(iface =>   // , ...unlicensedInterfaces
            iface?.name?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (removeInterfaceDuplicates) {
            interfaces = interfaces.filter(iface => !nodeLabels.includes(iface.name));
        }
        return interfaces;
    }, [interfaceData, portChannelData, removeInterfaceDuplicates, nodeLabels, searchTerm, selectedDevice, deviceList, pro_getinterfacephy]);


    const filteredActionList = () => {
        actionLists.forEach(item => {

            const draggable = true
            const cursorStyle = draggable ? 'move' : 'not-allowed';
            return (
                <div
                    key={item}
                    draggable={draggable}
                    onDragStart={(event) => onDragStart(event, { item })}
                    style={{ cursor: cursorStyle, width: 'auto' }}
                >
                    <div className="row">
                        <div className="col d-flex p-2 ml-1">
                            <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} >{item} </span>
                        </div>
                    </div>
                </div>
            );
        })

    }

    const renderInterface = useCallback((iface) => {
        const { name, isLicensed } = iface;
        const displayName = name;
        const className = name.toLowerCase().startsWith('port')
            ? "bg-white"
            : isLicensed
                ? "bg-white"
                : "bg-light";
        const draggable = name.toLowerCase().startsWith('port') || isLicensed || selectedDeviceOSVersion === 'OCTEONTX';
        const cursorStyle = draggable ? 'move' : 'not-allowed';
        return (
            <div
                key={name}
                className={className}
                draggable={draggable}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
                style={{ cursor: cursorStyle, width: 'auto' }}
            >
                <div className="row">
                    <div className="col d-flex p-2 ml-1">
                        <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} >{displayName} {InterfaceStatus(displayName) === "up" ? <GoDotFill style={{ color: 'green' }} /> : <GoDotFill style={{ color: 'orange' }} />}</span>
                    </div>
                </div>
            </div>
        );
    }, [onDragStart, selectedDeviceOSVersion]);

    const renderActions = useCallback((actionid) => {

        const name = "Action " + actionid;
        const className = "actionidbg-light";
        const draggable = true;
        const cursorStyle = draggable ? 'move' : 'not-allowed';
        return (
            <div
                key={actionid}
                className={className}
                draggable={draggable}
                onDragStart={draggable ? (event) => onDragStart(event, { name }) : undefined}
                style={{ cursor: cursorStyle, width: 'auto' }}
            >
                <div className="row">
                    <div className="col d-flex p-2 ml-1">
                        <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} > {"Action " + actionid} </span>
                    </div>
                </div>
            </div>
        );
    }, [onDragStart, selectedDeviceOSVersion]);

    return useMemo(() => (
        <Card>
            <CardBody className='p-1 '>
                <div className="vstack gap-1" style={{ height: '100vh' }}>
                    <div>
                        <i className="searchiconinterface"></i>
                        {!selectedDevice || !expandedDevices[selectedDevice] ? (
                            <form onSubmit={handleDeviceSearchSubmit} className="d-flex">
                                <Input
                                    className=" searchdeviceinput"
                                    type="text"
                                    placeholder="devices..."
                                    value={deviceSearchTerm}
                                    onChange={handleDeviceSearch}
                                    style={{
                                        borderRadius: '25px',
                                        height: '32px',
                                    }}
                                />
                                <button
                                    size="sm"
                                    type="submit"
                                    style={{
                                        borderRadius: '50%',
                                        width: '40px',
                                        border: 'none',
                                        height: '32px',
                                    }}
                                >
                                    <i className="ri-search-line"></i>
                                </button>
                            </form>
                        ) : (

                            <Input
                                className=" searchinterfaceinput"
                                type="text"
                                placeholder="interfaces..."
                                style={{
                                    borderRadius: '25px',
                                    height: '32px',
                                }}
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        )}
                    </div>

                    <div style={{ height: '90vh' }}>
                        <SimpleBar className="p-1" style={{ height: '88vh' }}>
                            {isLoading ? (
                                <div className="text-center">
                                    <Spinner color="primary" />
                                </div>
                            ) : (
                                deviceList.map(device => (
                                    <div key={device.id}>
                                        <Label check style={{ cursor: 'pointer', marginBottom: '5px', fontWeight: selectedDevice === device.deviceId ? 'bold' : 'normal', display: 'flex', alignItems: 'center' }}>
                                            {selectedDevice === device.deviceId ? (
                                                <span onClick={() => toggleDeviceExpansion(device.deviceId)} style={{ display: 'flex', alignItems: 'center' }}>
                                                    {expandedDevices[device.deviceId] ? '▼' : '▶'}&nbsp;{device.deviceId}
                                                </span>
                                            ) : (
                                                <span onClick={() => handleDeviceSelect(device.deviceId, device.osVersion)} style={{ display: 'flex', alignItems: 'center' }}>
                                                    {device.deviceId}
                                                </span>
                                            )}
                                            &nbsp;
                                            <span className={device?.status === 'Reachable' ? 'badge rounded-pill badge-soft-success' : 'badge rounded-pill badge-soft-danger'} style={{ fontSize: '0.6em', display: 'flex', alignItems: 'center' }}>
                                                {device?.status === 'Reachable' ? <i className="ri-arrow-up-line me-1" style={{ color: 'green' }}></i> : <i className="ri-arrow-down-line me-1" style={{ color: 'red' }}></i>}
                                                {device.osVersion}
                                            </span>
                                        </Label>

                                        {expandedDevices[device.deviceId] && selectedDevice === device.deviceId && (
                                            <div className="border">
                                                <SimpleBar style={{ height: '80vh' }}>
                                                    {device.osVersion === 'OCTEONTX' ? (
                                                        <>
                                                            <>

                                                                <div style={{ padding: '10px' }}>
                                                                    <Nav tabs>
                                                                        <NavItem>
                                                                            <NavLink
                                                                                className={classnames({ active: activeTab === '1' })}
                                                                                onClick={(e) => handleClick(e, '1')} // Handle the click event
                                                                                style={{ padding: '5px', fontSize: 'smaller' }}
                                                                            >
                                                                                Ingress
                                                                            </NavLink>
                                                                        </NavItem>
                                                                        <NavItem>
                                                                            <NavLink
                                                                                className={classnames({ active: activeTab === '2' })}
                                                                                onClick={(e) => handleClick(e, '2')} // Handle the click event
                                                                                style={{ padding: '5px', fontSize: 'smaller' }}
                                                                            >
                                                                                Egress
                                                                            </NavLink>
                                                                        </NavItem>
                                                                    </Nav>

                                                                    <TabContent activeTab={activeTab}>
                                                                        <TabPane tabId="1">
                                                                            {pro_getinterfacephyLoading ? (
                                                                                <div className="text-center">
                                                                                    <Spinner color="primary" />
                                                                                </div>
                                                                            ) : (
                                                                                filteredInterfaces.map(renderInterface)
                                                                            )}
                                                                        </TabPane>
                                                                        <TabPane tabId="2">
                                                                            <div>
                                                                                <div>
                                                                                    {actionLists && actionLists.length > 0 ? (
                                                                                        actionLists.map(action => (
                                                                                            renderActions(action)
                                                                                        ))
                                                                                    ) : (
                                                                                        <p>No actions found</p>
                                                                                    )}
                                                                                </div>
                                                                                {/* <div>
                                                                                    {actionLists && actionLists.length > 0 ? (
                                                                                        actionLists.map(action => (
                                                                                            <div key={action}>
                                                                                                <div
                                                                                                    key={action}
                                                                                                    draggable={true}
                                                                                                    style={{ cursor: 'move', width: 'auto' }}
                                                                                                >
                                                                                                    <div className="row">
                                                                                                        <div className="col d-flex p-2 ml-1">
                                                                                                            <Por />&nbsp;&nbsp;<span className="text-center pl-1" htmlFor="text" style={{ textDecoration: 'underline ' }} >Action {action}</span>
                                                                                                        </div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                        ))
                                                                                    ) : (
                                                                                        <p>No actions found</p>
                                                                                    )}
                                                                                </div> */}
                                                                            </div>
                                                                        </TabPane>
                                                                    </TabContent>
                                                                </div>

                                                            </>
                                                        </>
                                                    ) : (
                                                        InterfaceDataLoading ? (
                                                            <div className="text-center">
                                                                <Spinner color="primary" />
                                                            </div>
                                                        ) : (
                                                            filteredInterfaces.map(renderInterface)
                                                        )
                                                    )}
                                                </SimpleBar>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </SimpleBar>
                    </div>
                    <div className="hstack d-flex pe-1 ps-1">
                        <span >{currentPage}/{totalPages}</span>&nbsp;
                        <Button className="me-1 " size="sm" style={{ width: '12px', height: '16px', padding: '0px' }} onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>◀</Button>
                        <Button size="sm" style={{ width: '12px', height: '16px', padding: '0px' }} onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>▶</Button> &nbsp;&nbsp;
                        <form onSubmit={handlePageInputSubmit} className="d-flex">
                            <Input
                                type="number"
                                value={pageInput}
                                onChange={handlePageInputChange}
                                placeholder=""
                                style={{ width: '20px', height: '16px', padding: '0px' }}
                                min="1"
                                onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                disabled={totalPages === 1}
                                max={totalPages}
                            />
                            <Button size="sm" style={{ width: '20px', height: '18px', padding: '0px' }} disabled={totalPages === 1} type="submit" className="ml-1">Go</Button>
                        </form>
                    </div>
                </div>
            </CardBody>
        </Card>
    ), [filteredInterfaces, renderInterface, searchTerm, deviceSearchTerm, onDragStart, handleSearch, handleDeviceSearch, handleDeviceSearchSubmit, deviceList, expandedDevices, toggleDeviceExpansion, selectedDevice, handleDeviceSelect, currentPage, totalPages, pageInput, InterfaceDataLoading, pro_getinterfacephyLoading, isLoading]);
});

export default InterfaceList;