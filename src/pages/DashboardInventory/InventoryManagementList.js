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
  Button,
  Popover,
  PopoverBody,
  Dropdown,
  DropdownItem,
  DropdownMenu,
} from "reactstrap";

import add_device from "../../assets/images/docs/add_device.PNG";
import manage_devices from "../../assets/images/docs/manage_devices.PNG";
import device_terminal from "../../assets/images/docs/device_terminal.PNG";
import device_status from "../../assets/images/docs/device_status.PNG";
import single_device_delete from "../../assets/images/docs/Single_Device_Delete_Button.png";
import multiple_device_delete from "../../assets/images/docs/selected_devices_delete_button.png";
import { MdOutlineSettings } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import { verifyLicenseKeyAction } from "../../store/actions";
import { AiTwotoneStar } from "react-icons/ai";
import { VscDebugConsole } from "react-icons/vsc";
import {
  RiDeleteBin5Fill,
  RiRestartLine,
  RiInformationFill,
  RiSettings2Fill,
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
import { BsThreeDotsVertical } from "react-icons/bs";
import NoDataFound from "../DeviceManagement/Pro/NoData";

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
  const [devicName, setDeviceName] = useState("SONIC");
  const dispatch = useDispatch();
  const history = useNavigate();
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const tableRef = useRef(null);
  useEffect(() => {
    dispatch(getUserData());
  }, []);
  const [filters, setFilters] = useState({
    deviceId: "",
    hostname: "",
    osVersion: "",
    vendor: "",
    macAddress: "",
    model: "",
  });
  const [openPopover, setOpenPopover] = useState("");
  const filterRefs = useRef({});
  const [selectedRows, setSelectedRows] = useState([]);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [selectAll, setSelectAll] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [actionMenuPosition, setActionMenuPosition] = useState({
    top: 0,
    left: 0,
  });
  const [sonicTotalCount, setSonicTotalCount] = useState(0);
  const [sonicUpCount, setSonicUpCount] = useState(0);
  const [sonicDownCount, setSonicDownCount] = useState(0);
  const [octeontxTotalCount, setOcteontxTotalCount] = useState(0);
  const [octeontxUpCount, setOcteontxUpCount] = useState(0);
  const [octeontxDownCount, setOcteontxDownCount] = useState(0);
  const [deleteWarningModal, setDeleteWarningModal] = useState(false);
  const [devicesToDelete, setDevicesToDelete] = useState([]);
  const [sortConfig, setSortConfig] = useState({
    key: "deviceId",
    direction: "asc",
  });

  // Add this sorting function before the return statement
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Add this helper function to get the correct sort value based on device type
  const getSortValue = (item, key) => {
    switch (key) {
      case "deviceId":
        return item.deviceId;
      case "hostname":
        return item.osVersion === "sonic"
          ? item.hostname
          : item.osVersion === "OCTEONTX"
          ? item.systemInfo?.host_name
          : "";
      case "osVersion":
        return item.osVersion;
      case "vendor":
        return item.osVersion === "sonic"
          ? item.systemInfo?.vendorName
          : item.osVersion === "OCTEONTX"
          ? item.systemInfo?.vendor_name
          : "";
      case "macAddress":
        return item.osVersion === "sonic"
          ? item.systemInfo?.baseMacAddress
          : item.osVersion === "OCTEONTX"
          ? item.systemInfo?.base_mac_address
          : "";
      case "model":
        return item.osVersion === "sonic"
          ? item.systemInfo?.platformName
          : item.osVersion === "OCTEONTX"
          ? item.systemInfo?.platform_name
          : "";
      default:
        return "";
    }
  };

  // Add these handler functions
  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const togglePopover = (field) => {
    setOpenPopover(openPopover === field ? "" : field);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openPopover &&
        !event.target.closest(".popover") &&
        !event.target.closest("button")
      ) {
        setOpenPopover("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openPopover]);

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
  const [validIp, setValidIp] = useState(false);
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
    setValidIp(true);

    const ipAddress = event.target.elements["ip-address-field"].value;

    const deviceExists = uniqueDeviceList.some(
      (device) => device.deviceId === ipAddress
    );

    if (deviceExists) {
      toast.error("Device with this IP already exists");
      setShowBtn(true);
      return;
    }

    if (event.target.elements["device-type-field"].value === "S") {
      if (
        /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(
          event.target.elements["ip-address-field"].value
        )
      ) {
        if (devicName === "OCTEONTX") {
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            username: event.target.elements["username"].value,
            password: event.target.elements["password"].value,
            osVersionName: "OCTEONTX",
          };
        } else {
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            // username: event.target.elements["username"].value,
            // password: event.target.elements["password"].value,
            // licenseKey: event.target.elements["License Key"].value,
          };
        }

        setShowBtn(false);
      } else {
        setShowBtn(true);
        toast.error("Enter valid IP Address");
        return;
      }
    } else if (event.target.elements["device-type-field"].value === "M") {
      if (
        /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(
          event.target.elements["start-ip-field"].value
        ) &&
        /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(
          event.target.elements["end-ip-field"].value
        )
      ) {
        // formData = {
        //   startIp: event.target.elements["start-ip-field"].value,
        //   endIp: event.target.elements["end-ip-field"].value,
        //   username: event.target.elements["username"].value,
        //   password: event.target.elements["password"].value,
        //   licenseKey: event.target.elements["License Key"].value,
        // };

        if (devicName === "OCTEONTX") {
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            username: event.target.elements["username"].value,
            password: event.target.elements["password"].value,
            osVersionName: "OCTEONTX",
          };
        } else {
          formData = {
            ipAddress: event.target.elements["ip-address-field"].value,
            // username: event.target.elements["username"].value,
            // password: event.target.elements["password"].value,
            // licenseKey: event.target.elements["License Key"].value,
          };
        }
        setShowBtn(false);
      } else {
        setShowBtn(true);
        toast.error("Enter valid Start or End IP Address");
        return;
      }
    }

    setIsLoading(true);
    setDeviceList([]);
    var addDeviceUrl = "";
    if (event.target.elements["device-os-field"].value === "SONIC") {
      addDeviceUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/device`;
    } else {
      addDeviceUrl = `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance`;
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
        fetchDevices_pro();
        fetchUnknownDevices();
        setIsLoading(false);
      }, 3000);
    });
  };

  // const fetchDevices_pro = async () => {
  //   setIsLoading(true);
  //   try {
  //     const requestBodyPro = {
  //       pageNo: currentPage,
  //       pageSize: 10,
  //       sortOrder: "ASC",
  //     };

  //     const response = await axios.post(
  //       `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
  //       requestBodyPro
  //     );

  //     const allDevices = [
  //       ...(response.deviceListResponseDTO || []),
  //       ...(response.deviceResponseDTO || [])
  //     ];

  //     setDeviceList(allDevices);

  //     setTotalCount(response.totalSize || 0);

  //     const reachableDevices = allDevices.filter(device => device.status === "Reachable").length;
  //     const unreachableDevices = allDevices.filter(device => device.status === "Not Reachable").length;

  //     setTotalKnownUpCount(reachableDevices);
  //     setTotalKnownDownCount(unreachableDevices);

  //     const octeontxDevices = response.deviceListResponseDTO || [];
  //     const sonicDevices = response.deviceResponseDTO || [];

  //     setOcteontxTotalCount(response.octeontxTotalSize || octeontxDevices.length);
  //     const octeontxReachable = octeontxDevices.filter(device => device.status === "Reachable").length;
  //     const octeontxUnreachable = octeontxDevices.filter(device => device.status === "Not Reachable").length;
  //     setOcteontxUpCount(octeontxReachable);
  //     setOcteontxDownCount(octeontxUnreachable);

  //     setSonicTotalCount(response.sonicTotalSize || sonicDevices.length);
  //     const sonicReachable = sonicDevices.filter(device => device.status === "Reachable").length;
  //     const sonicUnreachable = sonicDevices.filter(device => device.status === "Not Reachable").length;
  //     setSonicUpCount(sonicReachable);
  //     setSonicDownCount(sonicUnreachable);

  //   } catch (error) {
  //     console.error("Error fetching device data:", error);
  //     toast.error("Error fetching devices");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const fetchDevices_pro = async () => {
    setIsLoading(true);
    try {
      // First, get total counts by fetching all devices
      const allDevicesRequest = {
        pageNo: 1,
        pageSize: 1000, // Large enough to get all devices
        sortOrder: "ASC",
      };

      const allDevicesResponse = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
        allDevicesRequest
      );

      // Get all devices for counting
      const totalDevices = [
        ...(allDevicesResponse.deviceListResponseDTO || []),
        ...(allDevicesResponse.deviceResponseDTO || []),
      ];

      // Calculate total counts
      const totalReachable = totalDevices.filter(
        (device) => device.status === "Reachable"
      ).length;
      const totalUnreachable = totalDevices.filter(
        (device) => device.status === "Not Reachable"
      ).length;

      // Calculate OCTEONTX counts
      const octeontxDevices = allDevicesResponse.deviceListResponseDTO || [];
      const octeontxReachable = octeontxDevices.filter(
        (device) => device.status === "Reachable"
      ).length;
      const octeontxUnreachable = octeontxDevices.filter(
        (device) => device.status === "Not Reachable"
      ).length;

      // Calculate SONIC counts
      const sonicDevices = allDevicesResponse.deviceResponseDTO || [];
      const sonicReachable = sonicDevices.filter(
        (device) => device.status === "Reachable"
      ).length;
      const sonicUnreachable = sonicDevices.filter(
        (device) => device.status === "Not Reachable"
      ).length;

      // Now fetch paginated data for display
      const paginatedRequest = {
        pageNo: currentPage,
        pageSize: 10,
        sortOrder: "ASC",
      };

      const paginatedResponse = await axios.post(
        `${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/all/list`,
        paginatedRequest
      );

      // Set paginated data for display
      const currentPageDevices = [
        ...(paginatedResponse.deviceListResponseDTO || []),
        ...(paginatedResponse.deviceResponseDTO || []),
      ];

      // Update all states
      setDeviceList(currentPageDevices);
      setTotalCount(totalDevices.length);
      setTotalKnownUpCount(totalReachable);
      setTotalKnownDownCount(totalUnreachable);

      setOcteontxTotalCount(octeontxDevices.length);
      setOcteontxUpCount(octeontxReachable);
      setOcteontxDownCount(octeontxUnreachable);

      setSonicTotalCount(sonicDevices.length);
      setSonicUpCount(sonicReachable);
      setSonicDownCount(sonicUnreachable);
    } catch (error) {
      console.error("Error fetching device data:", error);
      toast.error("Error fetching devices");
    } finally {
      setIsLoading(false);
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
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const totalPages = Math.ceil(totalCount / 10);

  const UnknownTotalPages = Math.ceil(UnknowntotalCount / 10);

  useEffect(() => {
    fetchDevices_pro();
    fetchUnknownDevices();
    dispatch(getDevicePolling());
  }, [UnknowncurrentPage, currentPage]);

  const handleRefresh = async () => {
    setIsLoading(true);
    try {
      await fetchDevices_pro(); // Fetch OCTEONTX devices
    } catch (error) {
      console.error("Error refreshing devices:", error);
      toast.error("Error refreshing devices");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteDevices = async (deviceId) => {
    setTotalCount(0);
    setIsLoading(true);

    setUnknownDeviceList([]);

    await dispatch(deleteDevicesData(deviceId));

    const fetchAndReset = async () => {
      setIsLoading(true);
      setDeviceList([]);

      await fetchDevices_pro();
      setIsLoading(false);
      setUnknownDeviceList([]);
      await fetchUnknownDevices();
    };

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
      // await fetchDevices();
      await fetchDevices_pro();
      await fetchUnknownDevices();
    };

    // Perform async tasks after dispatches
    setTimeout(fetchAndReset, 4000);
  };

  const handleBulkAction = async (action) => {
    setShowActionMenu(false);

    switch (action) {
      case "reboot":
        selectedRows.forEach((deviceId) => handleRebootButton(deviceId));
        break;
      case "delete":
        setDevicesToDelete(selectedRows);
        setDeleteWarningModal(true);
        break;
      default:
        break;
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await Promise.all(
        devicesToDelete.map((deviceId) => deleteDevices(deviceId))
      );
      if (devicesToDelete.length === 1) {
        toast.success("Device deleted successfully");
      } else {
        toast.success("Devices deleted successfully");
      }
      setSelectedRows([]);
      setSelectAll(false);
    } catch (error) {
      console.error("Error deleting devices:", error);
      if (devicesToDelete.length === 1) {
        toast.error("Error deleting device");
      } else {
        toast.error("Error deleting devices");
      }
    } finally {
      setDeleteWarningModal(false);
      setDevicesToDelete([]);
    }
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

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isDeleteAction =
        event.target.closest(".dropdown-item") ||
        event.target.closest(".dropdown-menu");

      if (isDeleteAction) {
        return;
      }

      if (showActionMenu && !event.target.closest(".position-relative")) {
        setShowActionMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showActionMenu]);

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
    // fetchDevices();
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
    const uniqueDevices = devices.reduce(
      (acc, device) => {
        if (!acc.set.has(device.deviceId)) {
          acc.set.add(device.deviceId);
          acc.result.push(device);
        }
        return acc;
      },
      { set: new Set(), result: [] }
    );

    return uniqueDevices.result;
  };

  const uniqueDeviceList = removeDuplicates(deviceList);

  return (
    <React.Fragment>
      <Row className="mb-3 pb-1">
        <Col xs={12}>
          <div className="d-flex align-items-lg-center flex-lg-row flex-column">
            <div className="flex-grow-1">
              <div
                className="fs-18 mb-1"
                style={{ display: "flex", alignItems: "center" }}
              >
                <span>Inventory ({totalCount})</span>

                <span
                  id="reachabledevice"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    backgroundColor: "#0ab39c",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginLeft: "10px",
                    marginRight: "10px",
                  }}
                >
                  <span
                    style={{
                      color: "white",
                      fontSize: "12px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {totalKnownUpCount}
                    <i className="ri-arrow-up-line" />
                  </span>
                </span>

                <UncontrolledTooltip
                  placement="bottom"
                  target="reachabledevice"
                >
                  Reachable Devices
                </UncontrolledTooltip>

                <span
                  id="unreachabledevices"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    backgroundColor: "#f06548",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: "10px",
                  }}
                >
                  <span
                    style={{
                      color: "white",
                      fontSize: "12px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {totalKnownDownCount}
                    <i className="ri-arrow-down-line" />
                  </span>
                </span>

                <UncontrolledTooltip
                  placement="bottom"
                  target="unreachabledevices"
                >
                  Unreachable Devices
                </UncontrolledTooltip>
              </div>
            </div>

            <div className="mt-3 mt-lg-0">
              <form action="#">
                <Row className="g-2 mb-0 align-items-center">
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
                      onClick={handleRefresh}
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
                  <div className="col-auto">
                    <button
                      type="button"
                      className="btn btn-primary btn-icon waves-effect waves-light layout-rightside-btn"
                      onClick={toggle}
                      id="questionMark"
                    >
                      <i
                        class="ri-question-line"
                        style={{ fontSize: "15px" }}
                      ></i>
                    </button>
                    <UncontrolledTooltip
                      placement="bottom"
                      target="questionMark"
                    >
                      Information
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
                  <Table hover className="align-middle table-nowrap mb-4">
                    <thead className="table-light">
                      <tr
                        onMouseEnter={() => setHoveredRow("header")}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <th style={{ width: "40px", minWidth: "40px" }}>
                          <Input
                            type="checkbox"
                            checked={selectAll}
                            onChange={(e) => {
                              setSelectAll(e.target.checked);
                              if (e.target.checked) {
                                setSelectedRows(
                                  uniqueDeviceList.map((item) => item.deviceId)
                                );
                              } else {
                                setSelectedRows([]);
                              }
                            }}
                          />
                        </th>

                        <th
                          onClick={() => handleSort("deviceId")}
                          style={{
                            minWidth: "120px",
                            padding: "12px 16px",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex align-items-center">
                            Node IP
                            {sortConfig.key === "deviceId" && (
                              <span className="ms-2">
                                {sortConfig.direction === "asc" ? "▲" : "▼"}
                              </span>
                            )}
                            <button
                              ref={(el) =>
                                (filterRefs.current["deviceId"] = el)
                              }
                              className="btn btn-sm p-0 ms-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePopover("deviceId");
                              }}
                            >
                              <i className="ri-filter-line"></i>
                            </button>
                            <Popover
                              isOpen={openPopover === "deviceId"}
                              target={() => filterRefs.current["deviceId"]}
                              toggle={() => togglePopover("deviceId")}
                              trigger="legacy"
                              placement="right"
                            >
                              <PopoverBody>
                                <Input
                                  type="text"
                                  placeholder="Filter IP..."
                                  value={filters.deviceId}
                                  onChange={(e) =>
                                    handleFilterChange(
                                      "deviceId",
                                      e.target.value
                                    )
                                  }
                                  autoFocus
                                />
                              </PopoverBody>
                            </Popover>
                          </div>
                        </th>

                        <th
                          onClick={() => handleSort("hostname")}
                          style={{
                            minWidth: "120px",
                            padding: "12px 16px",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex align-items-center">
                            Hostname
                            {sortConfig.key === "hostname" && (
                              <span className="ms-2">
                                {sortConfig.direction === "asc" ? "▲" : "▼"}
                              </span>
                            )}
                            <button
                              ref={(el) =>
                                (filterRefs.current["hostname"] = el)
                              }
                              className="btn btn-sm p-0 ms-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePopover("hostname");
                              }}
                            >
                              <i className="ri-filter-line"></i>
                            </button>
                            <Popover
                              isOpen={openPopover === "hostname"}
                              target={() => filterRefs.current["hostname"]}
                              toggle={() => togglePopover("hostname")}
                              trigger="legacy"
                              placement="right"
                            >
                              <PopoverBody>
                                <Input
                                  type="text"
                                  placeholder="Filter Hostname..."
                                  value={filters.hostname}
                                  onChange={(e) =>
                                    handleFilterChange(
                                      "hostname",
                                      e.target.value
                                    )
                                  }
                                  autoFocus
                                />
                              </PopoverBody>
                            </Popover>
                          </div>
                        </th>

                        <th
                          onClick={() => handleSort("osVersion")}
                          style={{
                            minWidth: "120px",
                            padding: "12px 16px",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex align-items-center">
                            OS Version
                            {sortConfig.key === "osVersion" && (
                              <span className="ms-2">
                                {sortConfig.direction === "asc" ? "▲" : "▼"}
                              </span>
                            )}
                            <button
                              ref={(el) =>
                                (filterRefs.current["osVersion"] = el)
                              }
                              className="btn btn-sm p-0 ms-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePopover("osVersion");
                              }}
                            >
                              <i className="ri-filter-line"></i>
                            </button>
                            <Popover
                              isOpen={openPopover === "osVersion"}
                              target={() => filterRefs.current["osVersion"]}
                              toggle={() => togglePopover("osVersion")}
                              trigger="legacy"
                              placement="right"
                            >
                              <PopoverBody>
                                <Input
                                  type="text"
                                  placeholder="Filter OS Version..."
                                  value={filters.osVersion}
                                  onChange={(e) =>
                                    handleFilterChange(
                                      "osVersion",
                                      e.target.value
                                    )
                                  }
                                  autoFocus
                                />
                              </PopoverBody>
                            </Popover>
                          </div>
                        </th>

                        <th
                          onClick={() => handleSort("vendor")}
                          style={{
                            minWidth: "120px",
                            padding: "12px 16px",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex align-items-center">
                            Vendor
                            {sortConfig.key === "vendor" && (
                              <span className="ms-2">
                                {sortConfig.direction === "asc" ? "▲" : "▼"}
                              </span>
                            )}
                            <button
                              ref={(el) => (filterRefs.current["vendor"] = el)}
                              className="btn btn-sm p-0 ms-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePopover("vendor");
                              }}
                            >
                              <i className="ri-filter-line"></i>
                            </button>
                            <Popover
                              isOpen={openPopover === "vendor"}
                              target={() => filterRefs.current["vendor"]}
                              toggle={() => togglePopover("vendor")}
                              trigger="legacy"
                              placement="right"
                            >
                              <PopoverBody>
                                <Input
                                  type="text"
                                  placeholder="Filter Vendor..."
                                  value={filters.vendor}
                                  onChange={(e) =>
                                    handleFilterChange("vendor", e.target.value)
                                  }
                                  autoFocus
                                />
                              </PopoverBody>
                            </Popover>
                          </div>
                        </th>

                        <th
                          onClick={() => handleSort("macAddress")}
                          style={{
                            minWidth: "120px",
                            padding: "12px 16px",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex align-items-center">
                            MAC Address
                            {sortConfig.key === "macAddress" && (
                              <span className="ms-2">
                                {sortConfig.direction === "asc" ? "▲" : "▼"}
                              </span>
                            )}
                            <button
                              ref={(el) =>
                                (filterRefs.current["macAddress"] = el)
                              }
                              className="btn btn-sm p-0 ms-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePopover("macAddress");
                              }}
                            >
                              <i className="ri-filter-line"></i>
                            </button>
                            <Popover
                              isOpen={openPopover === "macAddress"}
                              target={() => filterRefs.current["macAddress"]}
                              toggle={() => togglePopover("macAddress")}
                              trigger="legacy"
                              placement="right"
                            >
                              <PopoverBody>
                                <Input
                                  type="text"
                                  placeholder="Filter MAC Address..."
                                  value={filters.macAddress}
                                  onChange={(e) =>
                                    handleFilterChange(
                                      "macAddress",
                                      e.target.value
                                    )
                                  }
                                  autoFocus
                                />
                              </PopoverBody>
                            </Popover>
                          </div>
                        </th>

                        <th
                          onClick={() => handleSort("model")}
                          style={{
                            minWidth: "120px",
                            padding: "12px 16px",
                            cursor: "pointer",
                          }}
                        >
                          <div className="d-flex align-items-center">
                            Model
                            {sortConfig.key === "model" && (
                              <span className="ms-2">
                                {sortConfig.direction === "asc" ? "▲" : "▼"}
                              </span>
                            )}
                            <button
                              ref={(el) => (filterRefs.current["model"] = el)}
                              className="btn btn-sm p-0 ms-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePopover("model");
                              }}
                            >
                              <i className="ri-filter-line"></i>
                            </button>
                            <Popover
                              isOpen={openPopover === "model"}
                              target={() => filterRefs.current["model"]}
                              toggle={() => togglePopover("model")}
                              trigger="legacy"
                              placement="right"
                            >
                              <PopoverBody>
                                <Input
                                  type="text"
                                  placeholder="Filter Model..."
                                  value={filters.model}
                                  onChange={(e) =>
                                    handleFilterChange("model", e.target.value)
                                  }
                                  autoFocus
                                />
                              </PopoverBody>
                            </Popover>
                          </div>
                        </th>
                        <th></th>
                        <th
                          className="action"
                          style={{
                            minWidth: "50px",
                            padding: "12px 16px",
                            marginLeft: "20px",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              display: "inline-block",
                            }}
                          >
                            <button
                              className="btn btn-sm btn-icon p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowActionMenu(!showActionMenu);
                              }}
                              style={{
                                border: "none",
                                background: "none",
                                cursor: "pointer",
                              }}
                            >
                              <BsThreeDotsVertical size={18} />
                            </button>

                            {showActionMenu && (
                              <div>
                                <Dropdown
                                  isOpen={showActionMenu}
                                  toggle={() =>
                                    setShowActionMenu(!showActionMenu)
                                  }
                                  className="ms-sm-3"
                                  style={{
                                    position: "absolute",
                                    top: "30px",
                                    right: 120,
                                    zIndex: 1000,
                                  }}
                                >
                                  <DropdownMenu
                                    style={{ minWidth: "120px" }}
                                    className="dropdown-menu-end"
                                  >
                                    <DropdownItem
                                      onClick={() => handleBulkAction("reboot")}
                                      disabled={selectedRows.length === 0}
                                      style={{
                                        cursor:
                                          selectedRows.length > 0
                                            ? "pointer"
                                            : "not-allowed",
                                        opacity:
                                          selectedRows.length > 0 ? 1 : 0.5,
                                      }}
                                    >
                                      <RiRestartLine className="text-muted fs-16 align-middle me-1" />
                                      <span className="align-middle">
                                        &nbsp;&nbsp;Reboot
                                      </span>
                                    </DropdownItem>
                                    <DropdownItem
                                      onClick={() => handleBulkAction("delete")}
                                      className="text-danger"
                                      disabled={selectedRows.length === 0}
                                      style={{
                                        cursor:
                                          selectedRows.length > 0
                                            ? "pointer"
                                            : "not-allowed",
                                        opacity:
                                          selectedRows.length > 0 ? 1 : 0.5,
                                      }}
                                    >
                                      <RiDeleteBin5Fill className="text-danger fs-16 align-middle me-1" />
                                      <span className="align-middle">
                                        &nbsp;&nbsp;Delete{" "}
                                      </span>
                                    </DropdownItem>
                                  </DropdownMenu>
                                </Dropdown>
                              </div>
                            )}
                          </div>
                        </th>
                      </tr>
                    </thead>

                    <tbody
                      style={{ fontSize: "11.5px" }}
                      className="list form-check-all"
                    >
                      {isLoading ? (
                        <tr>
                          <td colSpan="8" className="text-center">
                            <Loader />
                          </td>
                        </tr>
                      ) : uniqueDeviceList.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="text-center">
                            <div
                              className="d-flex align-items-center justify-content-center"
                              style={{ minHeight: "100px" }}
                            >
                              <div>
                                <NoDataFound />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        [...uniqueDeviceList]
                          .filter((item) => {
                            if (
                              !item?.osVersion ||
                              item.osVersion.toString().toLowerCase() ===
                                "unknown"
                            ) {
                              return false;
                            }

                            return Object.entries(filters).every(
                              ([field, filterValue]) => {
                                if (!filterValue) return true;
                                const itemValue = getSortValue(item, field);
                                return itemValue
                                  ?.toString()
                                  .toLowerCase()
                                  .includes(filterValue.toLowerCase());
                              }
                            );
                          })
                          .sort((a, b) => {
                            const aValue = getSortValue(a, sortConfig.key);
                            const bValue = getSortValue(b, sortConfig.key);

                            if (aValue === null || aValue === undefined)
                              return 1;
                            if (bValue === null || bValue === undefined)
                              return -1;

                            let comparison = 0;
                            if (aValue > bValue) comparison = 1;
                            if (aValue < bValue) comparison = -1;

                            return sortConfig.direction === "desc"
                              ? comparison * -1
                              : comparison;
                          })
                          .map((item, index) => (
                            <tr
                              key={index}
                              onMouseEnter={() => setHoveredRow(item.deviceId)}
                              onMouseLeave={() => setHoveredRow(null)}
                            >
                              <td style={{ width: "40px", minWidth: "40px" }}>
                                {(hoveredRow === item.deviceId ||
                                  selectedRows.length > 0) && (
                                  <Input
                                    type="checkbox"
                                    checked={selectedRows.includes(
                                      item.deviceId
                                    )}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedRows([
                                          ...selectedRows,
                                          item.deviceId,
                                        ]);
                                      } else {
                                        setSelectedRows(
                                          selectedRows.filter(
                                            (id) => id !== item.deviceId
                                          )
                                        );
                                        setSelectAll(false);
                                      }
                                    }}
                                  />
                                )}
                              </td>

                              <td className="device_ip">
                                {item?.status.toLowerCase() === "reachable" ? (
                                  <>
                                    <span
                                      id={`reachabledevice_${index}`}
                                      style={{
                                        width: "10px",
                                        height: "10px",
                                        borderRadius: "50%",
                                        backgroundColor: "#0ab39c",
                                        display: "inline-block",
                                        marginRight: "10px",
                                      }}
                                    />
                                    <UncontrolledTooltip
                                      placement="bottom"
                                      target={`reachabledevice_${index}`}
                                    >
                                      Device Reachable
                                    </UncontrolledTooltip>
                                  </>
                                ) : (
                                  <>
                                    <span
                                      id={`unreachabledevice_${index}`}
                                      style={{
                                        width: "10px",
                                        height: "10px",
                                        borderRadius: "50%",
                                        display: "inline-block",
                                        marginRight: "10px",
                                        backgroundColor: "#f06548",
                                      }}
                                    />
                                    <UncontrolledTooltip
                                      placement="bottom"
                                      target={`unreachabledevice_${index}`}
                                    >
                                      Device Unreachable
                                    </UncontrolledTooltip>
                                  </>
                                )}
                                &nbsp;
                                {item?.deviceId}
                              </td>

                              <td className="hostname">
                                {item?.osVersion === "sonic"
                                  ? item?.hostname
                                  : item?.osVersion === "OCTEONTX"
                                  ? item?.systemInfo?.host_name
                                  : null}
                              </td>

                              <td className="os_version">{item?.osVersion}</td>

                              <td className="vendor">
                                {item.osVersion === "sonic"
                                  ? item?.systemInfo?.vendorName
                                  : item?.osVersion === "OCTEONTX"
                                  ? item?.systemInfo?.vendor_name
                                  : null}
                              </td>

                              <td className="mac_address">
                                {item.osVersion === "sonic"
                                  ? item?.systemInfo?.baseMacAddress
                                  : item?.osVersion === "OCTEONTX"
                                  ? item?.systemInfo?.base_mac_address
                                  : null}
                              </td>

                              <td className="model">
                                {item?.osVersion === "sonic"
                                  ? item?.systemInfo?.platformName
                                  : item?.osVersion === "OCTEONTX"
                                  ? item?.systemInfo?.platform_name
                                  : null}
                              </td>

                              <td>
                                <div className="d-flex gap-2">
                                  <div className="edit">
                                    <button
                                      className="btn btn-sm btn-success edit-item-btn"
                                      data-bs-toggle="modal"
                                      data-bs-target="#showModal"
                                      id={`viewdeviceinfo_${index}`}
                                      onClick={() => {
                                        history(
                                          `/device/${item?.deviceId}/${item?.osVersion}`
                                        );
                                      }}
                                      style={{
                                        fontSize: "10px",
                                        opacity:
                                          item?.status.toLowerCase() ===
                                          "reachable"
                                            ? 1
                                            : 0.5,
                                        cursor:
                                          item?.status.toLowerCase() ===
                                          "reachable"
                                            ? "pointer"
                                            : "not-allowed",
                                      }}
                                    >
                                      Manage
                                    </button>
                                    <UncontrolledTooltip
                                      placement="bottom"
                                      target={`viewdeviceinfo_${index}`}
                                    >
                                      {item?.status.toLowerCase() ===
                                      "reachable"
                                        ? "Manage Device"
                                        : "Device is unreachable"}
                                    </UncontrolledTooltip>
                                  </div>

                                  {isAdmin && (
                                    <>
                                      <div
                                        className="console"
                                        id={`console_${index}`}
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
                                            disabled={
                                              item?.status.toLowerCase() !==
                                              "reachable"
                                            }
                                            style={{
                                              opacity:
                                                item?.status.toLowerCase() ===
                                                "reachable"
                                                  ? 1
                                                  : 0.5,
                                              cursor:
                                                item?.status.toLowerCase() ===
                                                "reachable"
                                                  ? "pointer"
                                                  : "not-allowed",
                                            }}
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
                                          target={`console_${index}`}
                                        >
                                          {item?.status.toLowerCase() ===
                                          "reachable"
                                            ? "Open console"
                                            : "Console unavailable - Device is unreachable"}
                                        </UncontrolledTooltip>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </td>

                              <td></td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </Table>

                  {totalCount > 10 && (
                    <div className="d-flex justify-content-end">
                      <Pagination>
                        <Pagination.Prev
                          onClick={handlePreviousPage}
                          disabled={currentPage === 1}
                        >
                          Previous
                        </Pagination.Prev>

                        {totalPages <= 5 ? (
                          // If 5 or fewer pages, show all
                          [...Array(totalPages)].map((_, index) => (
                            <Pagination.Item
                              key={index + 1}
                              active={currentPage === index + 1}
                              onClick={() => handlePagination(index + 1)}
                            >
                              {index + 1}
                            </Pagination.Item>
                          ))
                        ) : (
                          // If more than 5 pages, show current page with neighbors
                          <>
                            {currentPage > 2 && (
                              <Pagination.Item
                                onClick={() => handlePagination(1)}
                              >
                                1
                              </Pagination.Item>
                            )}
                            {currentPage > 3 && <Pagination.Ellipsis />}

                            {[...Array(5)].map((_, index) => {
                              const pageNum = Math.min(
                                Math.max(currentPage - 2 + index, 1),
                                totalPages
                              );
                              if (pageNum <= totalPages && pageNum >= 1) {
                                return (
                                  <Pagination.Item
                                    key={pageNum}
                                    active={currentPage === pageNum}
                                    onClick={() => handlePagination(pageNum)}
                                  >
                                    {pageNum}
                                  </Pagination.Item>
                                );
                              }
                              return null;
                            })}

                            {currentPage < totalPages - 2 && (
                              <Pagination.Ellipsis />
                            )}
                            {currentPage < totalPages - 1 && (
                              <Pagination.Item
                                onClick={() => handlePagination(totalPages)}
                              >
                                {totalPages}
                              </Pagination.Item>
                            )}
                          </>
                        )}

                        <Pagination.Next
                          onClick={handleNextPage}
                          disabled={currentPage === totalPages}
                        >
                          Next
                        </Pagination.Next>
                      </Pagination>
                    </div>
                  )}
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
              <span className="text-danger ps-1" style={{ fontSize: "0.5rem" }}>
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
                onChange={() =>
                  setDeviceName(
                    document.getElementById("device-os-field").value
                  )
                }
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

            {devicName === "OCTEONTX" ? (
              <>
                <FormGroup>
                  <Label htmlFor="username">Username</Label>
                  <span
                    className="text-danger ps-1"
                    style={{ fontSize: "0.5rem" }}
                  >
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
                  <span
                    className="text-danger ps-1"
                    style={{ fontSize: "0.5rem" }}
                  >
                    <AiTwotoneStar />
                  </span>
                  <Input
                    id="password"
                    placeholder="password"
                    type="password"
                    required
                  />
                </FormGroup>
              </>
            ) : (
              <></>
            )}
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
          <b>1.</b> Network Devices running <b>Maestro Vision</b>.<br></br>
          <b>2.</b> click on <img src={add_device} height={40} /> button to add
          new device into NMS.
          <br></br>
          <b>3.</b>To delete devices: Select device(s) with checkboxes → Click 3-dot menu ( ⋮ ) → Choose Delete → Confirm removal.
          <br></br>
          <b>4.</b> Click on manage button{" "}
          <img src={manage_devices} height={40} /> to edit device
          configurations.
          <br></br>
          <b>5.</b> Click on open console button{" "}
          <img src={device_terminal} height={40} /> to open device console.
          <br></br>
          <b>6.</b> State{" "}
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#0ab39c",
              display: "inline-block",
              marginRight: "10px",
            }}
          />{" "}
          shows the current state of device.
          <br></br>
          {/* <b>7.</b> Click on delete{" "}
          <img src={single_device_delete} height={40} /> in device tray to
          delete that device from NMS
          <br></br> */}
        </ModalBody>
      </Modal>
      {/* Delete Warning Modal */}
      {/* Delete Warning Modal */}
      <Modal
        isOpen={deleteWarningModal}
        toggle={() => setDeleteWarningModal(false)}
        style={{ maxWidth: "500px" }} // Add specific width
      >
        <ModalBody className="text-center">
          <div className="mt-2">
            <lord-icon
              src="https://cdn.lordicon.com/gsqxdxog.json"
              trigger="loop"
              colors="primary:#f7b84b,secondary:#f06548"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <div className="mt-4 pt-2 fs-15">
              <p className="text-muted mb-4">
                {devicesToDelete.length === 1
                  ? "Are you sure you want to delete this device?"
                  : `Are you sure you want to delete these ${devicesToDelete.length} devices?`}
              </p>
              <div className="hstack gap-2 justify-content-center">
                <Button
                  className="btn-light"
                  onClick={() => setDeleteWarningModal(false)}
                >
                  Cancel
                </Button>
                <Button className="btn-danger" onClick={handleConfirmDelete}>
                  Yes, Delete
                </Button>
              </div>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default InventoryManagementList;
