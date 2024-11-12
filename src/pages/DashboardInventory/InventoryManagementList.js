import React, { useState, useEffect, useRef } from "react";
import {
  Badge,
  Card,
  CardBody,
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
  FormGroup,
  Label,
  Input,
  UncontrolledTooltip,
} from "reactstrap";

import add_device from "../../assets/images/docs/add_device.PNG";
import manage_devices from "../../assets/images/docs/manage_devices.PNG";
import device_terminal from "../../assets/images/docs/device_terminal.PNG";
import device_status from "../../assets/images/docs/device_status.PNG";
import single_device_delete from "../../assets/images/docs/Single_Device_Delete_Button.png";
import multiple_device_delete from "../../assets/images/docs/selected_devices_delete_button.png";

import { ToastContainer, toast } from "react-toastify";
import { verifyLicenseKeyAction } from "../../store/actions";
import { AiTwotoneStar } from "react-icons/ai";
import { VscDebugConsole } from "react-icons/vsc";
import {
  RiDeleteBin5Fill,
  RiRestartLine,
  RiInformationFill,
} from "react-icons/ri";
import * as Yup from "yup";
import { useFormik } from "formik";
import { Link, useParams } from "react-router-dom";
import List from "list.js";
//Import Flatepicker
import RebootModal from "./sonicRebootModal";
//redux
import { useSelector, useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";
import {
  deleteDevicesData,
  getDevicesData,
  getDevicePolling,
  registerDeviceaction,
} from "../../store/DevicesList/action";
import { Form } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { getUserData } from "../../store/user/action";
import { DOMAIN, PROTOCOL, PORT_8081 } from "../../helpers/url_helper";
import axios from "axios";
import Pagination from "react-bootstrap/Pagination";
import { postlatestalarmeventdata } from "../../store/TopologyLogs/action";
import Loader from "../../Components/Common/Loader";

const InventoryManagementList = (props) => {
  const [modal_list, setmodal_list] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [deviceType, setDeviceType] = useState("S");
  const [deviceList, setDeviceList] = useState([]);
  const [unknownDeviceList, setUnknownDeviceList] = useState([]);
  const [pollingData, setPollingData] = useState([]);
  const [knownupsDowns, setknownupsDowns] = useState([]);
  const [unknownupsDowns, setunknownupsDowns] = useState([]);
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [licenseKey, setLicenseKey] = useState("");
  const [isLicenseKeyChanged, setIsLicenseKeyChanged] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [UnknowncurrentPage, setUnknownCurrentPage] = useState(1);
  const [UnknowntotalCount, setUnknownTotalCount] = useState(0);
  const [unknownSearchQuery, setUnknownSearchQuery] = useState("");
  const [knownSearchQuery, setknownSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [totalKnownUpCount, setTotalKnownUpCount] = useState(0);
  const [totalKnownDownCount, setTotalKnownDownCount] = useState(0);
  const [totalUNKnownUpCount, setTotalUNKnownUpCount] = useState(0);
  const [totalUNKnownDownCount, setTotalUNKnownDownCount] = useState(0);
  const [devicName,setDeviceName]=useState('SONIC');
  console.log(devicName)
  const dispatch = useDispatch();
  const history = useNavigate();
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const tableRef = useRef(null);
  useEffect(() => {
    dispatch(getUserData());
  }, []);
  

  useEffect(() => {
    if (tableRef.current) {
      const options = {
        valueNames: [
          "device_ip",
          "hostname",
          "vendor",
          "os_version",
          "mac_address",
          "model",
          "state",
        ],
        item: '<tr class="list-item"><td></td></tr>',
      };

      new List(tableRef.current, options);
    }
  }, [deviceList]);
  const [showUnknownTable, setShowUnknownTable] = useState(false);
  const [rebootModalOpen, setrebootModalOpen] = useState(false);
  const [rebootingDeviceId, setRebootingDeviceId] = useState(null);
  const [modalINS, setModalINS] = useState(false);
  const [validIp, setValidIp] = useState(false)
  const toggle = () => setModalINS(!modalINS);

  const handleRebootButton = (deviceId) => {
    setRebootingDeviceId(deviceId);
    setrebootModalOpen(true);
  };
  const handleRebootOpenModal = (deviceId) => {
    setRebootingDeviceId(deviceId);
    setrebootModalOpen(true);
  };
  const handleRebootCloseModal = () => {
    setRebootingDeviceId(null);
    setrebootModalOpen(false);
  };

  const [modal_delete, setmodal_delete] = useState(false);
  const tog_delete = () => {
    setmodal_delete(!modal_delete);
  };

  const deviceManagementForm = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: true,

    initialValues: {
      ipAddress: "",
      startIpAddress: "",
      endIpAddress: "",
      username: "",
      password: "",
      endIpAddress: "",
    },
    validationSchema: Yup.object({
      ipAddress: Yup.string().required("Please Enter IP Address"),
    }),
    onSubmit: (values) => {
      // dispatch(userForgetPassword(values, props.history));
    },
  });

  const handleChange = (event) => {
    setDeviceType(event.target.value);
  };
  const token = JSON.parse(sessionStorage.getItem("authUser"))
    ? JSON.parse(sessionStorage.getItem("authUser")).token
    : null;


  const handleSubmit = (event) => {
    setShowBtn(false);
    event.preventDefault();
    let formData;

    setShowBtn(false);
    setValidIp(true)


    if (event.target.elements["device-type-field"].value === "S") {
      if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(event.target.elements["ip-address-field"].value)) {
        
        if(devicName === "OCTEONTX"){
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            username: event.target.elements["username"].value,
            password: event.target.elements["password"].value,
            osVersionName : "OCTEONTX",
          };
        }else{
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            // username: event.target.elements["username"].value,
            // password: event.target.elements["password"].value,
            // licenseKey: event.target.elements["License Key"].value,
          };
        }

        setShowBtn(false)
      } else { 
        setShowBtn(true)
        toast.error("Enter valid IP Address")
        return;
      }

    } else if (event.target.elements["device-type-field"].value === "M") {
      if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(event.target.elements["start-ip-field"].value) && /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(event.target.elements["end-ip-field"].value)) {
        // formData = {
        //   startIp: event.target.elements["start-ip-field"].value,
        //   endIp: event.target.elements["end-ip-field"].value,
        //   username: event.target.elements["username"].value,
        //   password: event.target.elements["password"].value,
        //   licenseKey: event.target.elements["License Key"].value,
        // };

        if(devicName === "OCTEONTX"){
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            username: event.target.elements["username"].value,
            password: event.target.elements["password"].value,
            osVersionName : "OCTEONTX",
          };
        }else{
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            // username: event.target.elements["username"].value,
            // password: event.target.elements["password"].value,
            // licenseKey: event.target.elements["License Key"].value,
          };
        }
        setShowBtn(false)
      } else {
        setShowBtn(true)
        toast.error("Enter valid Start or End IP Address")
        return;
      }
    }

    setIsLoading(true);
    setDeviceList([]);
    var addDeviceUrl = ''
    if (event.target.elements["device-os-field"].value === "SONIC") {
      addDeviceUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device`
    } else {
      addDeviceUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance`
    }

    fetch(addDeviceUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    }).then(() => {
      setmodal_list(false);
      setTimeout(() => {
        setIsLoading(true);
        fetchDevices();
        fetchUnknownDevices();
        setIsLoading(false);
      }, 3000);
    });



  };



  const fetchDevices = async () => {
    setIsLoading(true);
    try {
      const requestBody = {
        pageNo: currentPage,
        pageSize: 10,
        sortBy: "deviceId",
        sortOrder: "ASC",
        deviceId: knownSearchQuery === "" ? null : knownSearchQuery,
      };
      setDeviceList([]);

      const response = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/list`,
        requestBody
      );

      setDeviceList(response?.deviceListResponseDTO);
      setTotalCount(response?.totalSize);
      setTotalKnownUpCount(response?.reachableCount);
      setTotalKnownDownCount(response?.unreachableCount);
    } catch (error) {
      console.error("Error fetching device data:", error);
    }
    setIsLoading(false);
  };

  const advancedevicelist = []
  const fetchDevices_pro = async () => {
    setIsLoading(true);
    try {
      const requestBodyPro = {
        pageNo: currentPage,
        pageSize: 10,
        sortOrder: "ASC",
      };
      const responseocteontx = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
        requestBodyPro
      );
      advancedevicelist.push(responseocteontx.deviceListResponseDTO)
      Object.values(responseocteontx.deviceListResponseDTO).map((values, index) => {
        setDeviceList(deviceList => [...deviceList, values])
      })
    } catch (error) {
      console.error("Error fetching device data:", error);
    }
  };
  const fetchUnknownDevices = async () => {
    setIsLoading(true);
    try {
      const requestBody = {
        pageNo: UnknowncurrentPage,
        pageSize: 10,
        sortBy: "deviceId",
        sortOrder: "ASC",
        deviceId: unknownSearchQuery === "" ? null : unknownSearchQuery,
      };
      setUnknownDeviceList([]);
      const response = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device/unknown/list`,
        requestBody
      );
      setUnknownDeviceList(response?.deviceListResponseDTO);
      setUnknownTotalCount(response?.totalSize);
      setTotalUNKnownUpCount(response?.reachableCount);
      setTotalUNKnownDownCount(response?.unreachableCount);
    } catch (error) {
      console.error("Error fetching device data:", error);
    }
    setIsLoading(false);
  };

  const handlePagination = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handleNextPage = (e) => {
    setUnknownCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const totalPages = Math.ceil(totalCount / 10);

  const UnknownTotalPages = Math.ceil(UnknowntotalCount / 10);

  useEffect(() => {
    fetchDevices();
    fetchDevices_pro();
    fetchUnknownDevices();
    dispatch(getDevicePolling());
  }, [UnknowncurrentPage, currentPage]);

  const deleteDevices = async (deviceId) => {
    setTotalCount(10);
    setIsLoading(true);

    setUnknownDeviceList([]);

    await dispatch(deleteDevicesData(deviceId));

    // dispatch(getDevicesData());
    const fetchAndReset = async () => {
      setIsLoading(true);
      setDeviceList([]);

      await fetchDevices();
      await fetchDevices_pro();
      setIsLoading(false);
      setUnknownDeviceList([]);
      await fetchUnknownDevices();
    };

    // Perform async tasks after dispatches
    setTimeout(fetchAndReset, 4000);
  };

  const RegisterDevices = async (deviceId) => {
    setUnknownTotalCount(10);
    // Clear the list immediately
    setUnknownDeviceList([]);

    // Dispatch actions synchronously
    await dispatch(registerDeviceaction(deviceId));
    dispatch(getDevicesData());

    // Use local variables to manage async tasks
    const fetchAndReset = async () => {
      await fetchDevices();
      await fetchDevices_pro();
      await fetchUnknownDevices();
    };

    // Perform async tasks after dispatches
    setTimeout(fetchAndReset, 4000);
  };

  const filteredDevicesList = useSelector(
    (state) => state.DevicesListData.getDevicesData
  );

  const pollingValue = useSelector(
    (state) => state.DevicesListData.devicePolling
  );

  useEffect(() => {
    let key = "statusCode";
    if (
      Object.prototype.hasOwnProperty.call(pollingValue, key) &&
      pollingValue.statusCode === 200
    ) {
      dispatch(getDevicePolling());
      setPollingData(pollingValue[0]);
    } else {
      setPollingData(pollingValue[0]);
    }
  }, [pollingValue]);

  useEffect(() => {
    setDeviceList(filteredDevicesList);
  }, [filteredDevicesList]);

  useEffect(() => {
    dispatch(
      postlatestalarmeventdata({
        pageNo: 1,
        pageSize: 1000,
        isLatest: true,
      })
    );

    const dispatchAfter3Seconds = setTimeout(() => {
      dispatch(getUserData());
      dispatch(
        postlatestalarmeventdata({
          pageNo: 1,
          pageSize: 1000,
          isLatest: true,
        })
      );
    }, 3000);

    const dispatchAfter5Seconds = setTimeout(() => {
      dispatch(getUserData());
      dispatch(
        postlatestalarmeventdata({
          pageNo: 1,
          pageSize: 1000,
          isLatest: true,
        })
      );
    }, 5000);

    return () => {
      clearTimeout(dispatchAfter3Seconds);
      clearTimeout(dispatchAfter5Seconds);
    };
  }, [dispatch]);

  useEffect(() => {
    let key = "status";
    if (
      Object.prototype.hasOwnProperty.call(deviceList, key) &&
      deviceList.status === 500
    ) {
      setknownupsDowns([[0], [0]]);
    } else {
      setknownupsDowns([
        deviceList?.filter(
          (device) =>
            device?.status == "Reachable" &&
            device?.osVersion.toLowerCase() !== "unknown" &&
            device?.osVersion !== null &&
            device?.osVersion !== ""
        ),
        deviceList?.filter(
          (device) =>
            device?.status != "Reachable" &&
            device?.osVersion.toLowerCase() !== "unknown" &&
            device?.osVersion !== null &&
            device?.osVersion !== ""
        ),
      ]);
    }
  }, [deviceList]);

  useEffect(() => {
    let key = "status";
    if (
      Object.prototype.hasOwnProperty.call(deviceList, key) &&
      deviceList.status === 500
    ) {
      setunknownupsDowns([[0], [0]]);
    } else {
      setunknownupsDowns([
        unknownDeviceList?.filter(
          (device) =>
            device?.status == "Reachable" &&
            (device?.osVersion.toLowerCase() === "unknown" ||
              device?.osVersion === null ||
              device?.osVersion === "")
        ),
        unknownDeviceList?.filter(
          (device) =>
            device?.status != "Reachable" &&
            (device?.osVersion.toLowerCase() === "unknown" ||
              device?.osVersion === null ||
              device?.osVersion === "")
        ),
      ]);
    }
  }, [deviceList]);

  var consoleurl = "http://" + process.env.REACT_APP_IP + ":2222/ssh/host/";

  const { user } = useSelector((state) => ({
    user: state?.Profile?.user,
  }));

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));

  const isAdmin = sessionstoragedata?.roles?.includes("ROLE_ADMIN");

  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (user && !isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));

        setUserId(obj.id);
        setUserName(obj.username);
        setRole(obj.roles);
      }
    }
  }, [user]);

  function isEmpty(obj) {
    return obj == null || Object.keys(obj).length === 0;
  }

  const handleknownInputChange = (e) => {
    setknownSearchQuery(e.target.value);
  };
  //knownSearchQuery
  const handleSearchClick = () => {
    fetchUnknownDevices();
  };

  const handleKnownSearchClick = () => {
    fetchDevices();
    fetchDevices_pro();
  };

  const handleEnterKey = (e) => {
    if (e.keyCode === 13) {
      handleSearchClick();
    }
  };
  const handleKnownEnterKey = (e) => {
    if (e.keyCode === 13) {
      handleKnownSearchClick();
    }
  };
  // Pagination Related things
  const maxVisiblePages = 5;
  const getPageNumbers = () => {
    const pageNumbers = [];
    let startPage = Math.max(
      1,
      UnknowncurrentPage - Math.floor(maxVisiblePages / 2)
    );
    let endPage = Math.min(UnknownTotalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers;
  };

  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const renderPageNumbers = () => {
    if (pageNumbers.length <= maxVisiblePages) {
      return pageNumbers.map((page) => (
        <Pagination.Item
          key={page}
          active={currentPage === page}
          onClick={() => handlePagination(page)}
        >
          {page}
        </Pagination.Item>
      ));
    } else {
      const leftEllipsis = currentPage > maxVisiblePages / 2 + 1;
      const rightEllipsis =
        currentPage < pageNumbers.length - maxVisiblePages / 2;

      if (!leftEllipsis) {
        const visiblePages = pageNumbers.slice(0, maxVisiblePages - 1);
        return (
          <>
            {visiblePages.map((page) => (
              <Pagination.Item
                key={page}
                active={currentPage === page}
                onClick={() => handlePagination(page)}
              >
                {page}
              </Pagination.Item>
            ))}
            <Pagination.Ellipsis disabled />
            <Pagination.Item
              onClick={() => handlePagination(pageNumbers.length)}
            >
              {pageNumbers.length}
            </Pagination.Item>
          </>
        );
      } else if (!rightEllipsis) {
        const visiblePages = pageNumbers.slice(-maxVisiblePages + 1);
        return (
          <>
            <Pagination.Item onClick={() => handlePagination(1)}>
              1
            </Pagination.Item>
            <Pagination.Ellipsis disabled />
            {visiblePages.map((page) => (
              <Pagination.Item
                key={page}
                active={currentPage === page}
                onClick={() => handlePagination(page)}
              >
                {page}
              </Pagination.Item>
            ))}
          </>
        );
      } else {
        const startPage = Math.max(
          1,
          currentPage - Math.floor(maxVisiblePages / 2)
        );
        const endPage = Math.min(
          pageNumbers.length,
          startPage + maxVisiblePages - 1
        );
        return (
          <>
            <Pagination.Item onClick={() => handlePagination(1)}>
              1
            </Pagination.Item>
            <Pagination.Ellipsis disabled />
            {pageNumbers.slice(startPage - 1, endPage).map((page) => (
              <Pagination.Item
                key={page}
                active={currentPage === page}
                onClick={() => handlePagination(page)}
              >
                {page}
              </Pagination.Item>
            ))}
            <Pagination.Ellipsis disabled />
            <Pagination.Item
              onClick={() => handlePagination(pageNumbers.length)}
            >
              {pageNumbers.length}
            </Pagination.Item>
          </>
        );
      }
    }
  };


  const removeDuplicates = (devices) => {
    const uniqueDevices = devices.reduce((acc, device) => {
      if (!acc.set.has(device.deviceId)) {
        acc.set.add(device.deviceId);
        acc.result.push(device);
      }
      return acc;
    }, { set: new Set(), result: [] });

    return uniqueDevices.result;
  };

  const uniqueDeviceList = removeDuplicates(deviceList);


  return (
    <React.Fragment>
      <Row className="mb-3 pb-1">
            <Col xs={12}>
              <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                <div className="flex-grow-1">
                  <div className="fs-18 mb-1">
                    <span
                      style={{
                        position: "absolute",
                        marginTop: "28px",
                        fontSize: "14px", // Increased font size to 14px
                        fontWeight: "bold", // Added font weight to make it bold
                        color: "#777777",
                      }}
                    >
                      Network Devices running Packet Maestro{" "}
                      <RiInformationFill
                        color="danger"
                        size={24}
                        onClick={toggle}
                      />
                    </span>
                    Total Devices ({totalCount})
                    <Badge color="success" id="reachabledevice">
                      {totalKnownUpCount} <i className="ri-arrow-up-line"></i>
                    </Badge>
                    <UncontrolledTooltip
                      placement="bottom"
                      target="reachabledevice"
                    >
                      Reachable Devices
                    </UncontrolledTooltip>
                    &nbsp;
                    <Badge color="danger" id="unreachabledevices">
                      {totalKnownDownCount}{" "}
                      <i className="ri-arrow-down-line"></i>
                    </Badge>
                    <UncontrolledTooltip
                      placement="bottom"
                      target="unreachabledevices"
                    >
                      Unreachable Devices
                    </UncontrolledTooltip>{" "}
                  </div>
                </div>

                <div className="mt-3 mt-lg-0">
                  <form action="#">
                    <Row className="g-3 mb-0 align-items-center">
                      <div className="col-auto">
                        <Col className="col-sm">
                          <div className="d-flex justify-content-sm-end">
                            <div className="search-box ms-2">
                              <input
                                type="text"
                                className="form-control search"
                                placeholder="Search..."
                                id="searchdevicelist"
                                value={knownSearchQuery}
                                onKeyDown={handleKnownEnterKey}
                                onChange={handleknownInputChange}
                              />
                              <i className="ri-search-line search-icon"></i>
                            </div>
                          </div>
                          <UncontrolledTooltip
                            placement="bottom"
                            target="searchdevicelist"
                          >
                            Search Device IP Address
                          </UncontrolledTooltip>
                        </Col>
                      </div>
                      <>
                        {isAdmin && (
                          <div className="col-auto">
                            <button
                              type="button"
                              className="btn btn-success"
                              onClick={() => {
                                setShowBtn(true);
                                tog_list();
                              }}
                              id="addnewdevices"
                            >
                              <i className="ri-add-circle-line align-middle me-1"></i>
                              Add Device
                            </button>

                            <UncontrolledTooltip
                              placement="bottom"
                              target="addnewdevices"
                            >
                              Add New Devices
                            </UncontrolledTooltip>
                          </div>
                        )}
                      </>
                      <div className="col-auto">
                        <button
                          type="button"
                          className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                          onClick={() => fetchDevices()}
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
      <Row>
        <Col lg={12}>
          <Card>

            <CardBody>
              <div id="deviceList">
                <div className="table-responsive table-card p-2 mb-1">
                  <Table
                    className="table align-middle table-nowrap"
                    ref={tableRef}
                  >
                   <thead className="table-light">
    <tr>
      <th className="sort" data-sort="device_ip" style={{ minWidth: '120px', padding: '12px 16px' }}>
        Node IP
      </th>
      <th className="sort" data-sort="hostname" style={{ minWidth: '120px', padding: '12px 16px' }}>
        Hostname
      </th>
      <th className="sort" data-sort="vendor" style={{ minWidth: '100px', padding: '12px 16px' }}>
        Vendor
      </th>
      <th className="sort" data-sort="os_version" style={{ minWidth: '80px', padding: '12px 16px' }}>
        OS
      </th>
      <th className="sort" data-sort="mac_address" style={{ minWidth: '140px', padding: '12px 16px' }}>
        MAC Address
      </th>
      <th className="sort" data-sort="model" style={{ minWidth: '100px', padding: '12px 16px' }}>
        Model
      </th>
      <th className="sort" data-sort="os_version" style={{ minWidth: '120px', padding: '12px 16px' }}>
        System Info
      </th>
      <th className="sort" data-sort="state" style={{ minWidth: '100px', padding: '12px 16px' }}>
        State
      </th>
      <th className="action" style={{ minWidth: '150px', padding: '12px 16px' }}></th>
    </tr>
  </thead>
                    <tbody style={{fontSize:'11.5px'}} className="list form-check-all">
                      {isLoading ? ( // Check if isLoading is true
                        <tr>
                          <td colSpan="8" className="text-center">
                            <Loader />
                          </td>
                        </tr>
                      ) : (
                        uniqueDeviceList?.map((item, index) => {
                          if (
                            item?.osVersion &&
                            item.osVersion.toString().toLowerCase() !==
                            "unknown"
                          ) {
                            return (
                              <tr key={index}>

                                <td  className="device_ip">{item?.deviceId}</td>
                                <td className="hostname">{item?.hostname}</td>
                                <td className="vendor">
                                  {item.osVersion === "sonic" ? (
                                    <>{item?.systemInfo?.vendorName}</>
                                  ) : (
                                    item?.systemInfo?.vendor
                                  )}
                                </td>
                                <td className="os_version">
                                  {item?.osVersion}
                                </td>
                                <td className="mac_address">
                                  {item.osVersion === "sonic" ? (
                                    <>
                                      {item?.systemInfo?.baseMacAddress}{" "}
                                      {item?.macAddress}
                                    </>
                                  ) : (
                                    item?.systemInfo?.mac
                                  )}
                                </td>
                                <td className="model">
                                  {item?.systemInfo?.["platformName"]}
                                </td>
                                <td className="sys_info">{item?.osVersion}</td>
                                <td className="state">
                                  {item?.status.toLowerCase() ===
                                    "reachable" ? (
                                    <>
                                      <Badge
                                        color="success"
                                        id="reachabledevice_1234"
                                        style={{ fontSize: "9px" }}
                                      >
                                        <i className="ri-arrow-up-line"></i> {item?.status}
                                      </Badge>
                                   
                                    </>
                                  ) : (
                                    <>
                                      <Badge
                                        color="danger"
                                        id="unreachabledevice_1234"
                                        style={{ fontSize: "9px" }}
                                      >
                                        <i className="ri-arrow-down-line"></i>{item?.status}
                                      </Badge>
                                      
                                    </>
                                  )}
                                </td>
                                <td>
                                  <div className="d-flex gap-2">
                                    <div className="edit">
                                      <button
                                        className="btn btn-sm btn-success edit-item-btn"
                                        data-bs-toggle="modal"
                                        data-bs-target="#showModal"
                                        id="viewdeviceinfo343"
                                        onClick={() => {
                                          history(
                                            `/device/${item?.deviceId}/${item?.osVersion}`
                                          );
                                        }}
                                        style={{fontSize:'9px'}} 
                                      >
                                        Manage
                                      </button>
                                      <UncontrolledTooltip
                                        placement="bottom"
                                        target="viewdeviceinfo343"
                                      >
                                        Manage Device
                                      </UncontrolledTooltip>
                                    </div>
                                    <>
                                      {isAdmin && (
                                        <div
                                          className="console"
                                          id="console897"
                                        >
                                          <Link
                                            onClick={() => {
                                              document.cookie
                                                .split(";")
                                                .forEach((c) => {
                                                  document.cookie = c
                                                    .replace(/^ +/, "")
                                                    .replace(
                                                      /=.*/,
                                                      "=;expires=" +
                                                      new Date().toUTCString() +
                                                      ";path=/"
                                                    );
                                                });
                                            }}
                                            to={consoleurl + item?.deviceId}
                                            target="_blank"
                                          >
                                            <button
                                              className="btn btn-sm btn-warning open-item-btn"
                                            //onClick={openConsoleTab}
                                            >
                                              <VscDebugConsole
                                                style={{
                                                  color: "white",
                                                  width: 15,
                                                  height: 15,
                                                }}
                                              />
                                            </button>
                                          </Link>
                                          <UncontrolledTooltip
                                            placement="bottom"
                                            target="console897"
                                          >
                                            Open console
                                          </UncontrolledTooltip>
                                        </div>
                                      )}
                                    </>
                                    <>
                                      {isAdmin && (
                                        <div>
                                          {item.osVersion === "sonic" && (
                                            <div
                                              className="reboot"
                                              id="reboot-div"
                                            >
                                              <button
                                                type="button"
                                                className="btn btn-sm btn-info open-item-btn"
                                                onClick={() => handleRebootButton(item.deviceId)}
                                              >
                                                <RiRestartLine
                                                  style={{
                                                    color: "white",
                                                    width: 15,
                                                    height: 15,
                                                  }}
                                                />
                                              </button>
                                              <UncontrolledTooltip
                                                placement="bottom"
                                                target="reboot-div"
                                              >
                                                Reboot Device
                                              </UncontrolledTooltip>
                                            </div>
                                          )}
                                          {rebootModalOpen && (
                                            <RebootModal
                                              onClose={handleRebootCloseModal}
                                              rebootingDevice={
                                                rebootingDeviceId
                                              }
                                            />
                                          )}
                                        </div>
                                      )}
                                    </>
                                    <>
                                      {process.env.REACT_APP_NMS ==
                                        "DPB_MODE_NMS" ? (
                                        <>
                                          {isAdmin && (
                                            <div className="remove">
                                              <button
                                                className="btn btn-sm btn-danger remove-item-btn"
                                                data-bs-toggle="modal"
                                                data-bs-target="#deleteRecordModal"
                                                onClick={() =>
                                                  deleteDevices(item.deviceId)
                                                }
                                              >
                                                <RiDeleteBin5Fill
                                                  style={{
                                                    color: "white",
                                                    width: 15,
                                                    height: 15,
                                                  }}
                                                />
                                              </button>
                                            </div>
                                          )}
                                        </>
                                      ) : (
                                        <></>
                                      )}
                                    </>
                                  </div>
                                </td>
                              </tr>
                            );
                          }
                          return null;
                        })
                      )}
                    </tbody>
                  </Table>
                  <div className="d-flex justify-content-end">
                    <Pagination>
                      <Pagination.Prev
                        onClick={handlePreviousPage}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </Pagination.Prev>
                      {renderPageNumbers()}
                      <Pagination.Next
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </Pagination.Next>
                    </Pagination>
                  </div>
                 
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
      <ToastContainer />
      {/* Add Modal */}
      <Modal
        isOpen={modal_list}
        toggle={() => {
          tog_list();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list();
          }}
        >
          {" "}
          Add Device{" "}
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(event) => handleSubmit(event)}
        >
          <ModalBody>
            <div className="mb-3">
              <label htmlFor="device-type-field" className="form-label">
                Type
              </label>
              <span className="text-danger ps-1" style={{ fontSize: "0.5rem" }}>
                <AiTwotoneStar />
              </span>
              <select
                className="form-select"
                data-trigger
                name="device-type-field"
                id="device-type-field"
                onChange={handleChange}
                required
              >
                <option value="S">Single Device</option>
                <option value="M">Device Range</option>
              </select>
            </div>
            {/* {deviceType === "S" && ( */}
            <div className="mb-3">
              <label htmlFor="ip-address-field" className="form-label">
                IP Address
              </label>
              <span
                className="text-danger ps-1"
                style={{ fontSize: "0.5rem" }}
              >
                <AiTwotoneStar />
              </span>
              <input
                type="text"
                id="ip-address-field"
                name="ipAddress"
                className="form-control"
                placeholder="Enter IP Address"
                required
              />
            </div>
            {/* )} */}
            <div className="mb-3">
              <label htmlFor="device-type-field" className="form-label">
                OS Version
              </label>
              <span className="text-danger ps-1" style={{ fontSize: "0.5rem" }}>
                <AiTwotoneStar />
              </span>
              <select
                className="form-select"
                data-trigger
                name="device-os-field"
                id="device-os-field"
                onChange={()=>setDeviceName(document.getElementById('device-os-field').value)}
                required
              >
                <option value="SONIC">SONIC</option>
                <option value="OCTEONTX">OCTEONTX</option>
              </select>
            </div>
            {deviceType === "M" && (
              <>
                <div className="mb-3">
                  <label htmlFor="start-ip-field" className="form-label">
                    Start Addres
                  </label>
                  <span
                    className="text-danger ps-1"
                    style={{ fontSize: "0.5rem" }}
                  >
                    <AiTwotoneStar />
                  </span>
                  <input
                    type="text"
                    id="start-ip-field"
                    className="form-control"
                    placeholder="Enter Start IP Address"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="end-ip-field" className="form-label">
                    End Address
                  </label>
                  <span
                    className="text-danger ps-1"
                    style={{ fontSize: "0.5rem" }}
                  >
                    <AiTwotoneStar />
                  </span>
                  <input
                    type="text"
                    id="end-ip-field"
                    className="form-control"
                    placeholder="Enter End IP Address"
                    required
                  />
                </div>
              </>
            )}


            {(devicName ==='OCTEONTX') ? <>
            
              <FormGroup>
              <Label htmlFor="username">Username</Label>
              <span className="text-danger ps-1" style={{ fontSize: "0.5rem" }}>
                <AiTwotoneStar />
              </span>
              <Input
                id="username"
                name="username"
                placeholder="username"
                type="text"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="password">Password</Label>
              <span className="text-danger ps-1" style={{ fontSize: "0.5rem" }}>
                <AiTwotoneStar />
              </span>
              <Input id="password" placeholder="password" type="password" required />
            </FormGroup> 
            </>: <>
            
            </>}


           
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list(false)}
              >
                Close
              </button>
              <button
                type="submit"
                disabled={!showBtn}
                className="btn btn-success"
                id="add-btn"
              >
                Add Devices
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>

      {/* Remove Modal */}
      <Modal
        isOpen={modal_delete}
        toggle={() => {
          tog_delete();
        }}
        className="modal fade zoomIn"
        id="deleteRecordModal"
        centered
      >
        <ModalHeader
          toggle={() => {
            tog_delete();
          }}
        ></ModalHeader>
        <ModalBody>
          <div className="mt-2 text-center">
            <lord-icon
              src="https://cdn.lordicon.com/gsqxdxog.json"
              trigger="loop"
              colors="primary:#f7b84b,secondary:#f06548"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <div className="mt-4 pt-2 fs-15 mx-4 mx-sm-5">
              <h4>Are you sure ?</h4>
              <p className="text-muted mx-4 mb-0">
                Are you Sure You want to Remove this Record ?
              </p>
            </div>
          </div>
          <div className="d-flex gap-2 justify-content-center mt-4 mb-2">
            <button
              type="button"
              className="btn w-sm btn-light"
              onClick={() => setmodal_delete(false)}
            >
              Close
            </button>
            <button
              type="button"
              className="btn w-sm btn-danger "
              id="delete-record"
            >
              Yes, Delete It!
            </button>
          </div>
        </ModalBody>
      </Modal>
     
      {/* instructions */}
      <Modal isOpen={modalINS} toggle={toggle}>
        <ModalBody>
          <h2>Devices</h2>
          <b>1.</b> Network Devices running <b>Packet Maestro</b>.
          <br></br>
          <b>2.</b> click on <img src={add_device} height={40} /> button to add
          new device into NMS.
          <br></br>
          <b>3.</b> To delete multiple devices from the list, select the devices
          and click <img src={multiple_device_delete} height={40} />.<br></br>
          <b>4.</b> Click on manage button{" "}
          <img src={manage_devices} height={40} /> to edit device
          configurations.
          <br></br>
          <b>5.</b> Click on open console button{" "}
          <img src={device_terminal} height={40} /> to open device console.
          <br></br>
          <b>6.</b> State <img src={device_status} height={40} /> shows the
          current state of device.
          <br></br>
          <b>7.</b> Click on delete{" "}
          <img src={single_device_delete} height={40} /> in device tray to
          delete that device from NMS
          <h2>Unknown Devices</h2>
          <b>1.</b> Devices containing unknown OS.
          <br></br>
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default InventoryManagementList;

