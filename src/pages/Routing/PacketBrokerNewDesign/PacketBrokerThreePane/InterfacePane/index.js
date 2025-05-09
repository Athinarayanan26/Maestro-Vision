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
import ActionConfiguration from "../../../../DeviceManagement/Pro/LoadBalance/Action/ActionConfiguration";
import { useAdvancedPacketBroker } from "../../../PacketBrokerNewDesign/PacketBrokerThreePane/Context/Context";
import { Input, Card, CardBody, Label, Button, Spinner } from "reactstrap";
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../../../../helpers/url_helper";
import { ReactComponent as Por } from "../../../../../assets/images/packetbroker/por.svg";
import { TabContent, TabPane } from "reactstrap";
import { GoDotFill } from "react-icons/go";
import "react-toastify/dist/ReactToastify.css";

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

  const pro_getinterfacephyLoading = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getinterfacephyLoading
  );

  const pro_getactiondata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getactiondata
  );

  const pro_getsflowconfig = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getsflowconfig
  );

  const pro_getrule2actiondata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getrule2actiondata
  );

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
      console.log("Response ::: ---- ", response);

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
      setSelectedDevice(deviceId);
      setDeviceId(deviceId);
      setSelectedDeviceOSVersion(osVersion);

      if (deviceId) {
        if (osVersion === "OCTEONTX") {
          dispatch(getIngressConfigData(deviceId));
          dispatch(getActionData({ deviceId: deviceId }));
          // dispatch(getAclConfigData(deviceId));
        } else {
          dispatch(getInterfaceData(deviceId));
        }
      }
    },
    [dispatch, setSelectedDevice, setDeviceId, setSelectedDeviceOSVersion]
  );

  useEffect(() => {
  if (!selectedDevice && deviceList.length > 0) {
    const firstDevice = deviceList[0];
    handleDefaultDeviceSelect(firstDevice.deviceId, firstDevice.osVersion);
    setEditMap(null);
  }
}, [selectedDevice, deviceList]);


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
      const { name, isLicensed, isEnable = true } = iface;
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
      const status = InterfaceStatus(displayName);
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
                style={{ textDecoration: "underline" }}
              >
                {displayName}{" "}
                <GoDotFill
                  style={{ color: status === "up" ? "green" : "orange" }}
                />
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
                      height: "32px",
                      borderRadius: "25px",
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
                                        filteredInterfaces.map(renderInterface)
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

                                          {/* Render only when creating a new action */}
                                          <ActionConfiguration
                                            actionId={"New Action"}
                                            isNewAction={true}
                                            handleRefresh={() => {}}
                                          />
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
