import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import SimpleBar from "simplebar-react";
import axios from "axios";
import { getInterfaceData } from "../../../../../store/Interfaces/action";
import {
  getActionData,
  getIngressConfigData,
  getAclConfigData,
} from "../../../../../store/AdvancedPacketBroker/action";
import { useAdvancedPacketBroker } from "../../../PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context";
import { Input, Card, CardBody, Label, Button, Spinner } from "reactstrap";
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../helpers/url_helper";
import { ReactComponent as Por } from "../../../../../assets/images/packetbroker/por.svg";
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import { GoDotFill } from "react-icons/go";
import "react-toastify/dist/ReactToastify.css";
import { MultiSelect } from "react-multi-select-component";
import { useFormik } from "formik";
import {
  Global_Interface_Type,
  Global_Erspan_Type,
  Global_Basic_Action,
  Global_Designated_Strip,
  Global_slice_type,
  Global_desensitization_offset_type,
  Global_sample_output_mode,
  Gloabl_sample_output_layer_type,
} from "../../../../../common/globalfields";

import {
  ModalFooter,
  Row,
  Col,
  ModalHeader,
  ModalBody,
  Modal,
  UncontrolledTooltip,
} from "reactstrap";

const InterfaceList = React.memo(function InterfaceList() {
  const {
    EditMap,
    setEditMap,
    selectedDevice,
    setSelectedDevice,
    deviceId,
    setDeviceId,
    allNodes,
    removeInterfaceDuplicates,
    setSelectedDeviceOSVersion,
    selectedDeviceOSVersion,
    expandedDevices,
    setExpandedDevices,
    searchTerm,
    setSearchTerm,
    deviceSearchTerm,
    setDeviceSearchTerm,
  } = useAdvancedPacketBroker();
  const [deviceList, setDeviceList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageInput, setPageInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("1");
  const [actionForm, setActionForm] = useState(false);
  const [deviceChange, setDeviceChange] = useState(null);
  const [selected, setSelected] = useState([]);
  const dispatch = useDispatch();
  const InterfaceStatus = (ethernet) => {
    const ethernetcheck = interfaceData?.find(
      (iface) => iface.name === ethernet
    );
    if (ethernetcheck) {
      return ethernetcheck.operationStatus;
    }
  };

  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const handleClick = (event, tabId) => {
    toggle(tabId);
  };

  const { interfaceData, portChannelData, InterfaceDataLoading } = useSelector(
    (state) => ({
      interfaceData: state.Interface_reducer.interfaceData?.interfaceList,
      portChannelData:
        state.Interface_reducer.interfaceData?.portChannelDTOList,
      InterfaceDataLoading: state.Interface_reducer.InterfaceDataLoading,
    }),
    shallowEqual
  );
  const {
    pro_getinterfacephyLoading,
    pro_getactiondata,
    pro_getingressgroupdata,
    pro_getsflowconfig,
    pro_getrule2actiondata,
  } = useSelector((state) => ({
    pro_getinterfacephyLoading:
      state.AdvancedPP_reducer.pro_getinterfacephyLoading,
    pro_getinterfacephy123: state.AdvancedPP_reducer.pro_getinterfacephy,
    pro_actionLoading: state?.AdvancedPP_reducer?.pro_actionLoading,
    pro_getrule2actiondata: state.AdvancedPP_reducer.pro_getrule2actiondata,
    pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
    pro_getinterfacestat: state?.AdvancedPP_reducer?.pro_getinterfacestat,
    pro_getingressgroupdata: state?.AdvancedPP_reducer?.pro_getingressgroupdata,
    pro_getsflowconfig: state?.AdvancedPP_reducer?.pro_getsflowconfig,
  }));

  const transformInputToOutput = (inputData) => {
    return Object.keys(inputData !== undefined ? inputData : {}).map((key) => ({
      value: key,
      label: key,
    }));
  };
  const options = transformInputToOutput(pro_getsflowconfig["Interface Id"]);
  const tog_list = () => {
    setActionForm(!actionForm);
  };
  useEffect(() => {
    dispatch(getIngressConfigData({ deviceId: selectedDevice }));
  }, [selectedDevice]);

  const pro_getinterfacephy =
    pro_getingressgroupdata !== undefined
      ? pro_getingressgroupdata["Ingress Id"]
      : [];

  const actionLists = [];
  if (
    pro_getactiondata !== undefined &&
    pro_getactiondata.ActionList !== undefined &&
    !Array.isArray(pro_getactiondata)
  ) {
    Object.keys(pro_getactiondata.ActionList).map((idKey) => {
      actionLists.push(idKey);
    });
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

      const devices = [
        ...(response?.deviceListResponseDTO || []),
        ...(response?.deviceResponseDTO || []),
      ];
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
      if (current && typeof current === "object") {
        if (current.label) {
          labels.push(current.label);
        }
        Object.values(current).forEach((value) => {
          if (typeof value === "object") {
            stack.push(value);
          }
        });
      }
    }
    return labels;
  }, [allNodes]);

  const onDragStart = useCallback((event, iface) => {
    const interfaceData = JSON.stringify(iface);
    event.dataTransfer.setData("application/reactflow", interfaceData);
    event.dataTransfer.effectAllowed = "move";
  }, []);

  const handleSearch = useCallback((event) => {
    setSearchTerm(event.target.value);
  }, []);

  const handleDeviceSearch = useCallback((event) => {
    setDeviceSearchTerm(event.target.value);
  }, []);

  const handleDeviceSearchSubmit = useCallback(
    (event) => {
      event.preventDefault();
      fetchDevices(1, deviceSearchTerm);
    },
    [deviceSearchTerm]
  );

  const toggleDeviceExpansion = useCallback((deviceId) => {
    setExpandedDevices((prevState) => ({
      ...prevState,
      [deviceId]: !prevState[deviceId],
    }));
  }, []);

  // Event on device select from leftside pannel
  const handleDefaultDeviceSelect = useCallback(
    (deviceId, osVersion) => {
      //console.log(deviceId)
      setSelectedDevice(deviceId);
      setDeviceId(deviceId);
      setSelectedDeviceOSVersion(osVersion);

      if (deviceId) {
        if (osVersion === "OCTEONTX") {
          dispatch(getIngressConfigData(deviceId));
          dispatch(getActionData({ deviceId: deviceId }));
          dispatch(getAclConfigData(deviceId));
        } else {
          dispatch(getInterfaceData(deviceId));
        }
      }
    },
    [dispatch, setSelectedDevice, setDeviceId, setSelectedDeviceOSVersion]
  );

  if (selectedDevice == null) {
    const firstDevice = deviceList.length != 0 ? deviceList[0] : [];
    handleDefaultDeviceSelect(firstDevice.deviceId, firstDevice.osVersion);
    setEditMap(null);
  }

  const handleDeviceSelect = useCallback(
    (deviceId, osVersion) => {
      setSelectedDevice(deviceId);
      setDeviceId(deviceId);
      setSelectedDeviceOSVersion(osVersion);

      if (deviceId) {
        if (osVersion === "OCTEONTX") {
          dispatch(getIngressConfigData(deviceId));
        } else {
          dispatch(getInterfaceData(deviceId));
        }
      }
    },
    [
      dispatch,
      EditMap,
      setEditMap,
      setSelectedDevice,
      setDeviceId,
      setSelectedDeviceOSVersion,
    ]
  );

  const filteredInterfaces = useMemo(() => {
    if (
      selectedDevice &&
      deviceList.find((device) => device.deviceId === selectedDevice)
        ?.osVersion === "OCTEONTX"
    ) {
      return Object.keys(pro_getrule2actiondata.Id || {})
        .filter((name) => name.toLowerCase().includes(searchTerm.toLowerCase()))
        .map((name) => ({
          name,
          isEnable:
            Object.keys(
              pro_getrule2actiondata.Id[name]?.["Ingress Config"]?.[
                "Rule To Action"
              ] || {}
            ).length === 0, // true if empty object, false if not empty
        }));
    }

    const licensedInterfaces =
      interfaceData?.filter((iface) => iface.isLicensed) || [];
    const unlicensedInterfaces =
      interfaceData?.filter((iface) => !iface.isLicensed) || [];
    const portChannels = portChannelData || [];
    let interfaces = [...licensedInterfaces, ...portChannels].filter(
      (
        iface // , ...unlicensedInterfaces
      ) => iface?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (removeInterfaceDuplicates) {
      interfaces = interfaces.filter(
        (iface) => !nodeLabels.includes(iface.name)
      );
    }
    return interfaces;
  }, [
    interfaceData,
    portChannelData,
    removeInterfaceDuplicates,
    nodeLabels,
    searchTerm,
    selectedDevice,
    deviceList,
    pro_getinterfacephy,
    pro_getrule2actiondata,
  ]);

  const filteredActionList = () => {
    actionLists.forEach((item) => {
      const draggable = true;
      const cursorStyle = draggable ? "move" : "not-allowed";
      return (
        <div
          key={item}
          draggable={draggable}
          onDragStart={(event) => onDragStart(event, { item })}
          style={{ cursor: cursorStyle, width: "auto" }}
        >
          <div className="row">
            <div className="col d-flex p-2 ml-1">
              <Por />
              &nbsp;&nbsp;
              <span
                className="text-center pl-1"
                htmlFor="text"
                style={{ textDecoration: "underline " }}
              >
                {item}{" "}
              </span>
            </div>
          </div>
        </div>
      );
    });
  };

  const renderInterface = useCallback(
    (iface) => {
      const { name, isLicensed, isEnable } = iface;
      const displayName = name;
      const className = name.toLowerCase().startsWith("port")
        ? "bg-white"
        : isLicensed
        ? "bg-white"
        : "bg-light";
      const draggable =
        (name.toLowerCase().startsWith("port") ||
          isLicensed ||
          selectedDeviceOSVersion === "OCTEONTX") &&
        isEnable;
      const cursorStyle = draggable ? "move" : "not-allowed";
      return (
        <div
          key={name}
          //  className={className}
          draggable={draggable}
          onDragStart={
            draggable ? (event) => onDragStart(event, { name }) : undefined
          }
          style={{ cursor: cursorStyle, width: "auto" }}
        >
          <div className="row">
            <div className="col d-flex p-2 ml-1">
              <Por />
              &nbsp;&nbsp;
              <span
                className="text-center pl-1"
                htmlFor="text"
                style={{ textDecoration: "underline " }}
              >
                {displayName}{" "}
                {InterfaceStatus(displayName) === "up" ? (
                  <GoDotFill style={{ color: "green" }} />
                ) : (
                  <GoDotFill style={{ color: "orange" }} />
                )}
              </span>
            </div>
          </div>
        </div>
      );
    },
    [onDragStart, selectedDeviceOSVersion]
  );

  const renderActions = useCallback(
    (actionid) => {
      const name = "Action " + actionid;
      const className = "actionidbg-light";
      const draggable = true;
      const cursorStyle = draggable ? "move" : "not-allowed";
      return (
        <div
          key={actionid}
          className={className}
          draggable={draggable}
          onDragStart={
            draggable ? (event) => onDragStart(event, { name }) : undefined
          }
          style={{ cursor: cursorStyle, width: "auto" }}
        >
          <div className="row">
            <div className="col d-flex p-2 ml-1">
              <Por />
              &nbsp;&nbsp;
              <span
                className="text-center pl-1"
                htmlFor="text"
                style={{ textDecoration: "underline " }}
              >
                {" "}
                {"Action " + actionid}{" "}
              </span>
            </div>
          </div>
        </div>
      );
    },
    [onDragStart, selectedDeviceOSVersion]
  );

  const createNewAction = useFormik({
    enableReinitialize: false,
    initialValues: {},
    onSubmit: async (values) => {
      const basic_action = {};
      [
        "Type",
        "Interfaces",
        "Load Balance Mode",
        "Load Balance Weight",
        "Elags",
      ].forEach((param) => {
        if (param in values && values[param]) {
          basic_action[param] = values[param];
        }
      });
      const add_cpu_vlan = {};
      [
        "Cpu Vlan Interfaces",
        "Cpu Vlan Load Balance Mode",
        "Cpu Vlan Load Balance Weight",
      ].forEach((param) => {
        if (param in values && values[param]) {
          add_cpu_vlan[param] = values[param];
        }
      });
      const edit_mac = {};
      ["Edit Mac Source", "Edit Mac Destination", "Edit Mac Type"].forEach(
        (param) => {
          if (param === "Edit MAC Switch") {
            edit_mac["Switch"] = values[param];
          } else if (param in values && values[param]) {
            edit_mac[param] = values[param];
          }
        }
      );
      const add_mac_tag = {};
      [
        "Mac Tag Port Type",
        "Mac Tag Region",
        "Mac Tag Small Province",
        "Mac Tag Big Province",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add MAC Tag Switch"
            ? (add_mac_tag["Switch"] = values[param])
            : (add_mac_tag[param] = values[param]);
        }
      });
      const sample_output = {};
      [
        "Sample Output Interval Base",
        "Sample Output Interval Start",
        "Sample Output Interval End",
        "Sample Output Mode",
        "Sample Output Layer Type",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Sample Output Switch"
            ? (sample_output["Switch"] = values[param])
            : (sample_output[param] = values[param]);
        }
      });
      const refill_dmac_hash = {};
      ["Hash Modulus", "Ip Length", "Fill Zero Enable"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Refill DMAC Hash Switch"
            ? (refill_dmac_hash["Switch"] = values[param])
            : (refill_dmac_hash[param] = values[param]);
        }
      });
      const desensitization = {};
      [
        "Desensitization Select Mode",
        "Desensitization From",
        "Desensitization To",
        "Desensitization Regex",
        "Desensitization Mode",
        "Desensitization Set Hex",
        "Desensitization Keyword Offset",
        "Desensitization Keyword Length",
        "Desensitization Offset Type",
        "Desensitization Offset",
        "Desensitization Length",
        "Desensitization Rc4 Key",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Desensitization Switch"
            ? (desensitization["Switch"] = values[param])
            : (desensitization[param] = values[param]);
        }
      });
      const gre_encapsulation = {};
      ["Gre Dmac", "Gre Dip", "Gre Dscp"].forEach((param) => {
        if (param in values && values[param]) {
          param === "GRE Encapsulation Switch"
            ? (gre_encapsulation["Switch"] = values[param])
            : (gre_encapsulation[param] = values[param]);
        }
      });
      const remove_tunnel_header_gre = {};
      ["Remove Tunnel Header Gre Update Crc"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header GRE Switch"
            ? (remove_tunnel_header_gre["Switch"] = values[param])
            : (remove_tunnel_header_gre[param] = values[param]);
        }
      });
      const remove_tunnel_header_vlan = {};
      ["Vlan Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VLAN Switch"
            ? (remove_tunnel_header_vlan["Switch"] = values[param])
            : (remove_tunnel_header_vlan[param] = values[param]);
        }
      });
      const remove_tunnel_header_vxlan = {};
      ["Vxlan Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header VXLAN Switch"
            ? (remove_tunnel_header_vxlan["Switch"] = values[param])
            : (remove_tunnel_header_vxlan[param] = values[param]);
        }
      });
      const remove_tunnel_header_mpls = {};
      ["Mpls Layers"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Remove Tunnel Header MPLS Switch"
            ? (remove_tunnel_header_mpls["Switch"] = values[param])
            : (remove_tunnel_header_mpls[param] = values[param]);
        }
      });
      const vxlan_encapsulation = {};
      [
        "Vxlan Dmac",
        "Vxlan Dip",
        "Vxlan Dport",
        "Vxlan Vni",
        "Vxlan Dscp",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "VXLAN Encapsulation Switch"
            ? (vxlan_encapsulation["Switch"] = values[param])
            : (vxlan_encapsulation[param] = values[param]);
        }
      });
      const slice = {};
      ["Slice Bytes", "Slice Type", "Slice Flag Update"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Slice Switch"
            ? (slice["Switch"] = values[param])
            : (slice[param] = values[param]);
        }
      });
      const time_stamping = {};
      [""].forEach((param) => {
        if (param in values && values[param]) {
          param === "Time Stamping Switch"
            ? (time_stamping["Switch"] = values[param])
            : (time_stamping[param] = values[param]);
        }
      });
      const designated_strip = {};
      ["Strip Type Of Offset", "Strip Offset", "Strip Length"].forEach(
        (param) => {
          if (param in values && values[param]) {
            param === "Designated Strip Switch"
              ? (designated_strip["Switch"] = values[param])
              : (designated_strip[param] = values[param]);
          }
        }
      );
      const add_vlan = {};
      [
        "Vlan Load Balance Mode",
        "Add Vlan Load Balance Weight",
        "Vlans",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add VLAN Switch"
            ? (add_vlan["Switch"] = values[param])
            : param === "Add Vlan Load Balance Weight"
            ? (add_vlan["Add Vlan Load Balance Weight"] = values[param])
            : (add_vlan[param] = values[param]);
        }
      });
      const add_tenant_tag = {};
      ["Tenant Vni", "Tenant Id"].forEach((param) => {
        if (param in values && values[param]) {
          param === "Add Tenant Tag Switch"
            ? (add_tenant_tag["Switch"] = values[param])
            : (add_tenant_tag[param] = values[param]);
        }
      });
      const erspan_encapsulation = {};
      [
        "Erspan Encapsulation Switch",
        "Erspan Dmac",
        "Erspan Dip",
        "Erspan Type",
        "Erspan Dscp",
        "Erspan Session Id",
      ].forEach((param) => {
        if (param in values && values[param]) {
          param === "Erspan Encapsulation Switch"
            ? (erspan_encapsulation["Switch"] = values[param])
            : (erspan_encapsulation[param] = values[param]);
        }
      });

      const createbasicaction = (requestParams, actionid, basic_action) => {
        console.log(basic_action);
        if (Object.keys(basic_action).length > 0) {
          requestParams["Id"][actionid]["Basis Action"] = basic_action;
        }
      };

      const createadvancedaction = (
        requestParams,
        actionid,
        condition1,
        condition2,
        advanced_action
      ) => {
        if (Object.keys(advanced_action).length > 0) {
          requestParams["Id"][actionid][condition1][condition2] =
            advanced_action;
        }
      };

      var interfaceLists = selected.map((item) => item.value);
      if (interfaceLists.length > 0) {
        basic_action["Interfaces"] = interfaceLists;
      }
      const requestParams = {
        deviceId: deviceId,
        isUpdate: false,
        Id: {},
      };
      requestParams["Id"][values.actionid] = {};
      requestParams["Id"][values.actionid]["Basis Action"] = {};
      //requestParams["Id"][values.actionid]["Basis Action"] = basic_action
      createbasicaction(requestParams, values.actionid, basic_action);
      requestParams["Id"][values.actionid]["Additional Action"] = {};
      // requestParams["Id"][values.actionid]['Additional Action']["Erspan Encapsulation"] = erspan_encapsulation
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Erspan Encapsulation",
        erspan_encapsulation
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add CPU VLAN",
        add_cpu_vlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Add MAC Tag"] = add_mac_tag
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add MAC Tag",
        add_mac_tag
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Sample Output"] = sample_output
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Sample Output",
        sample_output
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Refill DMAC Hash"] = refill_dmac_hash
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Refill DMAC Hash",
        refill_dmac_hash
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Desensitization"] = desensitization
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Desensitization",
        desensitization
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header GRE"] = remove_tunnel_header_gre
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header GRE",
        remove_tunnel_header_gre
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header VLAN"] = remove_tunnel_header_vlan
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header VLAN",
        remove_tunnel_header_vlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header VXLAN"] = remove_tunnel_header_vxlan
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header VXLAN",
        remove_tunnel_header_vxlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Remove Tunnel Header MPLS"] = remove_tunnel_header_mpls
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Remove Tunnel Header MPLS",
        remove_tunnel_header_mpls
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Slice"] = slice
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Slice",
        slice
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Time Stamping"] = time_stamping
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Time Stamping",
        time_stamping
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Designated Strip"] = designated_strip
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Designated Strip",
        designated_strip
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Add VLAN"] = add_vlan
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add VLAN",
        add_vlan
      );
      // requestParams["Id"][values.actionid]['Additional Action']["Add Tenant Tag"] = add_tenant_tag
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Add Tenant Tag",
        add_tenant_tag
      );
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "Edit MAC",
        edit_mac
      );
      // requestParams["Id"][values.actionid]['Additional Action']["GRE Encapsulation"] = gre_encapsulation
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "GRE Encapsulation",
        gre_encapsulation
      );
      // requestParams["Id"][values.actionid]['Additional Action']["VXLAN Encapsulation"] = vxlan_encapsulation
      createadvancedaction(
        requestParams,
        values.actionid,
        "Additional Action",
        "VXLAN Encapsulation",
        vxlan_encapsulation
      );
      //return;
      if (
        !Object.keys(requestParams["Id"][values.actionid]["Additional Action"])
          .length > 0
      ) {
        delete requestParams["Id"][values.actionid]["Additional Action"];
      }
      if (
        !Object.keys(requestParams["Id"][values.actionid]["Basis Action"])
          .length > 0
      ) {
        delete requestParams["Id"][values.actionid]["Basis Action"];
      }
    },
  });

  return useMemo(
    () => (
      <Card>
        <CardBody className="p-1 ">
          <div className="vstack gap-1" style={{ height: "100vh" }}>
            <div>
              <i className="searchiconinterface"></i>
              {!selectedDevice || !expandedDevices[selectedDevice] ? (
                <form onSubmit={handleDeviceSearchSubmit} className="d-flex">
                  <Input
                    className="searchdeviceinput"
                    type="text"
                    placeholder="Devices"
                    value={deviceSearchTerm}
                    onChange={handleDeviceSearch}
                    style={{
                      borderRadius: "25px",
                      height: "32px",
                      border: "1px solid #0d6efd",
                    }}
                    onFocus={(e) =>
                      (e.target.style.border = "1px solid #0d6efd")
                    }
                    onBlur={(e) =>
                      (e.target.style.border = "1px solid #ced4da")
                    }
                  />
                  <button
                    size="sm"
                    type="submit"
                    style={{
                      borderRadius: "50%",
                      width: "40px",
                      border: "none",
                      height: "32px",
                      borderRadius: "25px",
                      border: "none",
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#e6f3ff",
                      border: "1px solid #0d6efd",
                      color: "#0d6efd",
                    }}
                  >
                    <i className="ri-search-line"></i>
                  </button>
                </form>
              ) : (
                <Input
                  className="searchinterfaceinput"
                  type="text"
                  placeholder="Interfaces"
                  style={{
                    borderRadius: "25px",
                    height: "32px",
                    border: "1px solid #ced4da",
                  }}
                  value={searchTerm}
                  onChange={handleSearch}
                  onFocus={(e) => (e.target.style.border = "1px solid #0d6efd")}
                  onBlur={(e) => (e.target.style.border = "1px solid #ced4da")}
                />
              )}
            </div>

            <div style={{ height: "90vh" }}>
              <SimpleBar
                className="p-1"
                style={{ height: "88vh", padding: "0px" }}
              >
                {isLoading ? (
                  <div className="text-center">
                    <Spinner color="primary" />
                  </div>
                ) : (
                  deviceList.map((device) => (
                    <div key={device.id}>
                      <Label
                        check
                        style={{
                          cursor: "pointer",
                          marginBottom: "5px",
                          fontWeight:
                            selectedDevice === device.deviceId
                              ? "bold"
                              : "normal",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {selectedDevice === device.deviceId ? (
                          <span
                            onClick={() =>
                              toggleDeviceExpansion(device.deviceId)
                            }
                            style={{ display: "flex", alignItems: "center" }}
                          >
                            {expandedDevices[device.deviceId] ? "▼" : "▶"}&nbsp;
                            {device.deviceId}
                          </span>
                        ) : (
                          <span
                            onClick={() =>
                              handleDeviceSelect(
                                device.deviceId,
                                device.osVersion
                              )
                            }
                            style={{ display: "flex", alignItems: "center" }}
                          >
                            {device.deviceId}
                          </span>
                        )}
                        &nbsp;
                        <span
                          className={
                            device?.status === "Reachable"
                              ? "badge rounded-pill badge-soft-success"
                              : "badge rounded-pill badge-soft-danger"
                          }
                          style={{
                            fontSize: "0.6em",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          {device?.status === "Reachable" ? (
                            <i
                              className="ri-arrow-up-line me-1"
                              style={{ color: "green" }}
                            ></i>
                          ) : (
                            <i
                              className="ri-arrow-down-line me-1"
                              style={{ color: "red" }}
                            ></i>
                          )}
                          {device.osVersion}
                        </span>
                      </Label>

                      {expandedDevices[device.deviceId] &&
                        selectedDevice === device.deviceId && (
                          <div>
                            <SimpleBar style={{ height: "80vh" }}>
                              {device.osVersion === "OCTEONTX" ? (
                                <>
                                  <>
                                    <div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "flex-start",
                                          gap: "2px",
                                          background: "#fff",
                                          borderRadius: "6px",
                                          height: "40px",
                                          position: "sticky",
                                          top: "0",
                                          zIndex: "1000",
                                        }}
                                      >
                                        {/* Ingress Tab */}
                                        <Button
                                          id="ingressTab"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleClick(e, "1");
                                          }}
                                          style={{
                                            height: "28px",
                                            padding: "0 2px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: "6px",
                                            borderRadius: "4px",
                                            background:
                                              activeTab === "1"
                                                ? "#f0f7ff"
                                                : "transparent",
                                            border: `1px solid ${
                                              activeTab === "1"
                                                ? "#0d6efd"
                                                : "#e0e0e0"
                                            }`,
                                            color:
                                              activeTab === "1"
                                                ? "#0d6efd"
                                                : "#666",
                                            fontSize: "13px",
                                            fontWeight:
                                              activeTab === "1" ? "500" : "400",
                                          }}
                                        >
                                          Ingress
                                        </Button>
                                        <UncontrolledTooltip
                                          placement="bottom"
                                          target="ingressTab"
                                        >
                                          Ingress
                                        </UncontrolledTooltip>

                                        {/* Egress Tab */}
                                        <Button
                                          id="egressTab"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleClick(e, "2");
                                          }}
                                          style={{
                                            height: "28px",
                                            padding: "0 2px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: "6px",
                                            borderRadius: "4px",
                                            background:
                                              activeTab === "2"
                                                ? "#f0f7ff"
                                                : "transparent",
                                            border: `1px solid ${
                                              activeTab === "2"
                                                ? "#0d6efd"
                                                : "#e0e0e0"
                                            }`,
                                            color:
                                              activeTab === "2"
                                                ? "#0d6efd"
                                                : "#666",
                                            fontSize: "13px",
                                            fontWeight:
                                              activeTab === "2" ? "500" : "400",
                                          }}
                                        >
                                          Egress
                                        </Button>
                                        <UncontrolledTooltip
                                          placement="bottom"
                                          target="egressTab"
                                        >
                                          Egress
                                        </UncontrolledTooltip>
                                        <button
                                          onClick={tog_list}
                                          className="btn btn-success mb-2 btn-sm"
                                          style={{
                                            width: "28px",
                                            height: "28px",
                                            padding: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: "4px",
                                            background: "#e6fff0",
                                            border: "1px solid #10b981",
                                            fontSize: "13px",
                                            color: "#10b981",
                                          }}
                                        >
                                          <i className="ri-add-circle-line"></i>
                                        </button>
                                      </div>
                                      <TabContent activeTab={activeTab}>
                                        <TabPane tabId="1">
                                          {pro_getinterfacephyLoading ? (
                                            <div className="text-center">
                                              <Spinner color="primary" />
                                            </div>
                                          ) : (
                                            filteredInterfaces.map(
                                              renderInterface
                                            )
                                          )}
                                        </TabPane>
                                        <TabPane tabId="2">
                                          {/* Form start */}
                                          <>
                                            <Modal
                                              isOpen={actionForm}
                                              toggle={tog_list}
                                              centered
                                              size="xl"
                                            >
                                              <ModalHeader
                                                className="bg-light p-3"
                                                toggle={tog_list}
                                              >
                                                Create Action
                                              </ModalHeader>
                                              <form
                                                className="tablelist-form"
                                                onSubmit={(e) => {
                                                  e.preventDefault();
                                                  createNewAction.handleSubmit();
                                                  return false;
                                                }}
                                                action="#"
                                              >
                                                <ModalBody>
                                                  <Row>
                                                    <h5>Basis Action</h5>
                                                    <Col md="12 p-3 mb-2">
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="actionid"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Action ID
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="actionid"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: number"
                                                          required
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Type"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Type
                                                        </label>
                                                        <select
                                                          className="form-select form-select-sm"
                                                          data-trigger
                                                          name="Type"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          id="Type"
                                                        >
                                                          <option value="">
                                                            Select Interface
                                                            Type
                                                          </option>
                                                          {Global_Interface_Type.map(
                                                            (type, index) => (
                                                              <option
                                                                key={index}
                                                                value={type}
                                                              >
                                                                {type}
                                                              </option>
                                                            )
                                                          )}
                                                        </select>
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Interfaces"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Interfaces
                                                        </label>

                                                        <MultiSelect
                                                          options={options}
                                                          value={selected}
                                                          onChange={setSelected}
                                                          labelledBy={"Select"}
                                                          isCreatable={true}
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Load Balance Mode"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Load Balance Mode
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Load Balance Mode"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: wrr"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="username"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Load Balance Weight
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Load Balance Weight"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 2:1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Elags"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Elags
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Elags"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 2:1"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <h5>Additional Action</h5>
                                                    <Col md="12 p-3 mb-2">
                                                      <h5>
                                                        Erspan Encapsulation
                                                      </h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Erspan Encapsulation Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Erspan Encapsulation Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Erspan Dmac"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Erspan Dmac
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Erspan Dmac"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 66:55:55:55:55:55"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Erspan Dip"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Erspan Dip
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Erspan Dip"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 192.168.1.100"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Erspan Type"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Erspan Type
                                                        </label>
                                                        <select
                                                          className="form-select form-select-sm"
                                                          data-trigger
                                                          name="Erspan Type"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          id="Erspan Type"
                                                        >
                                                          <option value="">
                                                            Select Erspan Type
                                                          </option>
                                                          {Global_Erspan_Type.map(
                                                            (type, index) => (
                                                              <option
                                                                key={index}
                                                                value={type}
                                                              >
                                                                {type}
                                                              </option>
                                                            )
                                                          )}
                                                        </select>
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Erspan Dscp"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Erspan Dscp
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Erspan Dscp"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-63"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Erspan Session Id"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Erspan Session Id
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Erspan Session Id"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1023"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Add CPU VLAN</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Add CPU VLAN Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Add CPU VLAN Switch"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Cpu Vlan Interfaces"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Cpu Vlan Interfaces
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Cpu Vlan Interfaces"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Enter interfaces"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Cpu Vlan Load Balance Mode"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Cpu Vlan Load Balance
                                                          Mode
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Cpu Vlan Load Balance Mode"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Enter load balance mode"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Cpu Vlan Load Balance Weight"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Cpu Vlan Load Balance
                                                          Weight
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Cpu Vlan Load Balance Weight"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Enter load balance weight"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Edit MAC</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Edit MAC Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Edit MAC Switch"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Edit Mac Source"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Edit Mac Source
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Edit Mac Source"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Enter MAC source"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Edit Mac Destination"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Edit Mac Destination
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Edit Mac Destination"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Enter MAC destination"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Edit Mac Type"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Edit Mac Type
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Edit Mac Type"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Enter MAC type"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col md="5 p-3 mb-2">
                                                      <h5>Add Tenant Tag</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Add Tenant Tag Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Tenant Vni"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Tenant Vni
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Tenant Vni"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          defaultValue={0}
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-16777215"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Tenant Id"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Tenant Id
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Tenant Id"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col md="7 p-3 mb-2">
                                                      <h5>Add VLAN</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Add VLAN Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Add VLAN Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vlan Load Balance Mode"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vlan Load Balance Mode
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vlan Load Balance Mode"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: "
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Load Balance Weight"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Load Balance Weight
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Add Vlan Load Balance Weight"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: normal"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vlans"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vlans
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vlans"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-4096 (multiple value by ,)"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col md="8 p-3 mb-2">
                                                      <h5>Designated Strip</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Designated Strip Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Designated Strip Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Strip Type Of Offset"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Strip Type Of Offset
                                                        </label>
                                                        <select
                                                          id="Strip Type Of Offset"
                                                          className="form-select form-select-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          name="Strip Type Of Offset"
                                                        >
                                                          <option value="">
                                                            Select Offset Type
                                                          </option>
                                                          {Global_Designated_Strip.map(
                                                            (
                                                              offsetType,
                                                              index
                                                            ) => (
                                                              <option
                                                                key={index}
                                                                value={
                                                                  offsetType
                                                                }
                                                              >
                                                                {offsetType}
                                                              </option>
                                                            )
                                                          )}
                                                        </select>
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Strip Offset"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Strip Offset
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Strip Offset"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 23"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Strip Length"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Strip Length
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Strip Length"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 34"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="4 p-3 mb-2">
                                                      <h5>Time Stamping</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Time Stamping Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Slice</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Slice Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Slice Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Slice Bytes"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Slice Bytes
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Slice Bytes"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 40-1550"
                                                        />
                                                      </div>

                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Slice Type"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Slice Type
                                                        </label>
                                                        <select
                                                          id="Slice Type"
                                                          className="form-select form-select-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          name="Slice Type"
                                                        >
                                                          <option value="">
                                                            Select Slice Type
                                                          </option>
                                                          {Global_slice_type.map(
                                                            (
                                                              sliceType,
                                                              index
                                                            ) => (
                                                              <option
                                                                key={index}
                                                                value={
                                                                  sliceType
                                                                }
                                                              >
                                                                {sliceType}
                                                              </option>
                                                            )
                                                          )}
                                                        </select>
                                                      </div>

                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Slice Flag Update"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Slice Flag Update
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Slice Flag Update"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="12 p-3 mb-2">
                                                      <h5>
                                                        VXLAN Encapsulation
                                                      </h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="VXLAN Encapsulation Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="VXLAN Encapsulation Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vxlan Dmac"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vxlan Dmac
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vxlan Dmac"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>

                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vxlan Dip"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vxlan Dip
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vxlan Dip"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>

                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vxlan Dport"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vxlan Dport
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vxlan Dport"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>

                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vxlan Vni"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vxlan Vni
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Vxlan Vni"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-16777215"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vxlan Dscp"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vxlan Dscp
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Vxlan Dscp"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-63"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="4 p-3 mb-2">
                                                      <h5>
                                                        Remove Tunnel Header
                                                        MPLS
                                                      </h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Remove Tunnel Header MPLS Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Remove Tunnel Header MPLS Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Mpls Layers"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Mpls Layers
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Mpls Layers"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0,0,0,0"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="4 p-3 mb-2">
                                                      <h5>
                                                        Remove Tunnel Header
                                                        VXLAN
                                                      </h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Remove Tunnel Header VXLAN Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Remove Tunnel Header VXLAN Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vxlan Layers"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vxlan Layers
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vxlan Layers"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0,0"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="4 p-3 mb-2">
                                                      <h5>
                                                        Remove Tunnel Header
                                                        VLAN
                                                      </h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Remove Tunnel Header VLAN Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Remove Tunnel Header VLAN Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Vlan Layers"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Vlan Layers
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Vlan Layers"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="6 p-3 mb-2">
                                                      <h5>
                                                        Remove Tunnel Header GRE
                                                      </h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Remove Tunnel Header GRE Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Remove Tunnel Header GRE Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Remove Tunnel Header Gre Update Crc"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Remove Tunnel Header
                                                          Gre Update Crc
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Remove Tunnel Header Gre Update Crc"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="6 p-3 mb-2">
                                                      <h5>GRE Encapsulation</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="GRE Encapsulation Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="GRE Encapsulation Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Gre Dmac"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Gre Dmac
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Gre Dmac"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Gre Dip"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Gre Dip
                                                        </label>
                                                        <input
                                                          type="text"
                                                          id="Gre Dip"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: name"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Gre Dscp"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Gre Dscp
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Gre Dscp"
                                                          className="form-control form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-63"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Desensitization</h5>
                                                      <div className="row">
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Switch"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Switch
                                                          </label>
                                                          <input
                                                            type="text"
                                                            id="Desensitization Switch"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-1"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Select Mode"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Select Mode
                                                          </label>

                                                          <select
                                                            className="form-select form-select-sm"
                                                            data-trigger
                                                            name="Desensitization Select Mode"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            id="Desensitization Select Mode"
                                                          >
                                                            <option value="">
                                                              Select Interface
                                                              Type
                                                            </option>
                                                            <option value="keyword">
                                                              keyword
                                                            </option>
                                                            <option value="customize">
                                                              customize
                                                            </option>
                                                          </select>
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Gre Dip"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization From
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization From"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 32768 - 32767"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization To"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization To
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization To"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-65535"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Times"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Times
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization Times"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-65535"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Regex"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Regex
                                                          </label>
                                                          <input
                                                            type="text"
                                                            id="Desensitization Regex"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: aaa,bbb"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Mode"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization Mode
                                                          </label>
                                                          <input
                                                            type="text"
                                                            id="Desensitization Mode"
                                                            className="form-control form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Enter mode"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Set Hex"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization Set
                                                            Hex
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization Set Hex"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-255"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Keyword Offset"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Keyword Offset
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization Keyword Offset"
                                                            className="form-control form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Enter keyword offset"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Keyword Length"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Keyword Length
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization Keyword Length"
                                                            className="form-control form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Enter keyword length"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Offset Type"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Offset Type
                                                          </label>
                                                          <select
                                                            id="Desensitization Offset Type"
                                                            className="form-select form-select-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            name="Desensitization Offset Type"
                                                          >
                                                            <option value="">
                                                              Select Offset Type
                                                            </option>
                                                            {Global_desensitization_offset_type.map(
                                                              (
                                                                offsetType,
                                                                index
                                                              ) => (
                                                                <option
                                                                  key={index}
                                                                  value={
                                                                    offsetType
                                                                  }
                                                                >
                                                                  {offsetType}
                                                                </option>
                                                              )
                                                            )}
                                                          </select>
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Offset"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Offset
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization Offset"
                                                            className="form-control form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Enter offset"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Length"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization
                                                            Length
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Desensitization Length"
                                                            className="form-control form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Enter length"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-4">
                                                          <label
                                                            htmlFor="Desensitization Rc4 Key"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Desensitization Rc4
                                                            Key
                                                          </label>
                                                          <input
                                                            type="text"
                                                            id="Desensitization Rc4 Key"
                                                            className="form-control form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Enter RC4 key"
                                                          />
                                                        </div>
                                                      </div>
                                                    </Col>

                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Refill DMAC Hash</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Refill DMAC Hash Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Refill DMAC Hash Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Hash Modulus"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Hash Modulus
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Hash Modulus"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 1-65535"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Ip Length"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Ip Length
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Ip Length"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 1-4"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Fill Zero Enable"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Fill Zero Enable
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Fill Zero Enable"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                    </Col>

                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Sample Output</h5>
                                                      <div className="row">
                                                        <div className="col-md-2 mb-2">
                                                          <label
                                                            htmlFor="Sample Output Switch"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Switch
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Sample Output Switch"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-1"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-2">
                                                          <label
                                                            htmlFor="Sample Output Interval Base"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Sample Output
                                                            Interval Base
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Sample Output Interval Base"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-65535"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-2">
                                                          <label
                                                            htmlFor="Sample Output Interval Start"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Sample Output
                                                            Interval Start
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Sample Output Interval Start"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-655355"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-2">
                                                          <label
                                                            htmlFor="Sample Output Interval End"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Sample Output
                                                            Interval End
                                                          </label>
                                                          <input
                                                            type="number"
                                                            id="Sample Output Interval End"
                                                            className="form-control  form-control-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            placeholder="Ex: 0-65535"
                                                          />
                                                        </div>
                                                        <div className="col-md-2 mb-2">
                                                          <label
                                                            htmlFor="Sample Output Mode"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Sample Output Mode
                                                          </label>
                                                          <select
                                                            id="Sample Output Mode"
                                                            className="form-select form-select-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            name="Sample Output Mode"
                                                          >
                                                            <option value="">
                                                              Select Mode
                                                            </option>
                                                            {Global_sample_output_mode.map(
                                                              (mode, index) => (
                                                                <option
                                                                  key={index}
                                                                  value={mode}
                                                                >
                                                                  {mode}
                                                                </option>
                                                              )
                                                            )}
                                                          </select>
                                                        </div>
                                                        <div className="col-md-2 mb-2">
                                                          <label
                                                            htmlFor="Sample Output Layer Type"
                                                            className="form-label"
                                                            style={{
                                                              marginBottom:
                                                                "0px",
                                                              height: "40px", // Fixed height for labels
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                            }}
                                                          >
                                                            Sample Output Layer
                                                            Type
                                                          </label>
                                                          <select
                                                            id="Sample Output Layer Type"
                                                            className="form-select form-select-sm"
                                                            onChange={
                                                              createNewAction.handleChange
                                                            }
                                                            onBlur={
                                                              createNewAction.handleBlur
                                                            }
                                                            name="Sample Output Layer Type"
                                                          >
                                                            <option value="">
                                                              Select Layer Type
                                                            </option>
                                                            {Gloabl_sample_output_layer_type.map(
                                                              (
                                                                layerType,
                                                                index
                                                              ) => (
                                                                <option
                                                                  key={index}
                                                                  value={
                                                                    layerType
                                                                  }
                                                                >
                                                                  {layerType}
                                                                </option>
                                                              )
                                                            )}
                                                          </select>
                                                        </div>
                                                      </div>
                                                    </Col>

                                                    <Col md="12 p-3 mb-2">
                                                      <h5>Add MAC Tag</h5>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Add MAC Tag Switch"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Switch
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Add MAC Tag Switch"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 0-1"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Mac Tag Port Type"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Mac Tag Port Type
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Mac Tag Port Type"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 66"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Mac Tag Region"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Mac Tag Region
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Mac Tag Region"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 66"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Mac Tag Small Province"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Mac Tag Small Province
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Mac Tag Small Province"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 77"
                                                        />
                                                      </div>
                                                      <div className="mb-1 with-200 ml-1">
                                                        <label
                                                          htmlFor="Mac Tag Big Province"
                                                          className="form-label"
                                                          style={{
                                                            marginBottom: "0px",
                                                          }}
                                                        >
                                                          Mac Tag Big Province
                                                        </label>
                                                        <input
                                                          type="number"
                                                          id="Mac Tag Big Province"
                                                          className="form-control  form-control-sm"
                                                          onChange={
                                                            createNewAction.handleChange
                                                          }
                                                          onBlur={
                                                            createNewAction.handleBlur
                                                          }
                                                          placeholder="Ex: 66"
                                                        />
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                </ModalBody>
                                                <ModalFooter>
                                                  <div className="hstack gap-2 justify-content-end">
                                                    <button
                                                      type="button"
                                                      className="btn btn-light"
                                                      onClick={tog_list}
                                                    >
                                                      Close
                                                    </button>
                                                    <button
                                                      type="submit"
                                                      className="btn btn-success"
                                                    >
                                                      submit
                                                    </button>
                                                  </div>
                                                </ModalFooter>
                                              </form>
                                            </Modal>
                                          </>
                                          {/* Form end */}
                                          <div>
                                            {actionLists &&
                                            actionLists.length > 0 ? (
                                              actionLists.map((action) =>
                                                renderActions(action)
                                              )
                                            ) : (
                                              <p>No actions found</p>
                                            )}
                                          </div>
                                        </TabPane>
                                      </TabContent>
                                    </div>
                                  </>
                                </>
                              ) : InterfaceDataLoading ? (
                                <div className="text-center">
                                  <Spinner color="primary" />
                                </div>
                              ) : (
                                filteredInterfaces.map(renderInterface)
                              )}
                            </SimpleBar>
                          </div>
                        )}
                    </div>
                  ))
                )}
              </SimpleBar>
            </div>

            <div
              className="hstack d-flex pe-1 ps-1"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <span>
                {currentPage}/{totalPages}
              </span>
              &nbsp;
              <Button
                className="me-1 "
                size="sm"
                style={{ width: "12px", height: "16px", padding: "0px" }}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ◀
              </Button>
              <Button
                size="sm"
                style={{ width: "12px", height: "16px", padding: "0px" }}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                ▶
              </Button>{" "}
              &nbsp;&nbsp;
              <form onSubmit={handlePageInputSubmit} className="d-flex">
                <Input
                  type="number"
                  value={pageInput}
                  onChange={handlePageInputChange}
                  placeholder=""
                  style={{ width: "40px", height: "16px", padding: "0px" }}
                  min="1"
                  onFocus={(e) =>
                    e.target.addEventListener(
                      "wheel",
                      function (e) {
                        e.preventDefault();
                      },
                      { passive: false }
                    )
                  }
                  disabled={totalPages === 1}
                  max={totalPages}
                />
                <Button
                  size="sm"
                  style={{ width: "20px", height: "18px", padding: "0px" }}
                  disabled={totalPages === 1}
                  type="submit"
                  className="ml-1"
                >
                  <i className="ri-search-line"></i>
                </Button>
              </form>
            </div>
          </div>
        </CardBody>
      </Card>
    ),
    [
      pro_getingressgroupdata,
      activeTab,
      actionForm,
      filteredInterfaces,
      renderInterface,
      deviceId,
      searchTerm,
      deviceSearchTerm,
      onDragStart,
      handleSearch,
      handleDeviceSearch,
      handleDeviceSearchSubmit,
      deviceList,
      expandedDevices,
      toggleDeviceExpansion,
      selectedDevice,
      handleDeviceSelect,
      currentPage,
      totalPages,
      pageInput,
      InterfaceDataLoading,
      pro_getinterfacephyLoading,
      isLoading,
      tog_list,
    ]
  );
});

export default InterfaceList;
