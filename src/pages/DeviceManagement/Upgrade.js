import React, { useCallback, useState, useEffect } from "react";
import {
  Table,
  Card,
  CardBody,
  CardHeader,
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
  UncontrolledTooltip,
} from "reactstrap";
import { Spinner } from "reactstrap";
import { IoReloadCircleOutline } from "react-icons/io5";
import { rebootDevice } from "../../store/actions";
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Loader from "../../Components/Common/Loader";
//redux
import { useSelector, useDispatch } from "react-redux";

import { useFormik } from "formik";
import RebootModal from "../DashboardInventory/sonicRebootModal";
import {
  getImageVersioning,
  setImageVersioning,
  setImageUpgrade,
  getMGMTIPData,
  createMGMTIPData,
  deleteMGMTIP,
  createROUTEIPData,
  deleteROUTEIP,
  getROUTEIPData,
} from "../../store/PacketProker/action";
import {
  deleteDevicesData,
  getDevicesData,
  setDevicePollingInterval,
  setDeviceProcessInterval,
  setDevicePolling,
  getDevicePolling,
  registerDeviceaction,
  syslogDeviceaction,
  verifyLicenseKeyAction,
  getLicenseListAction,
  addonLicenseKeyAction,
} from "../../store/DevicesList/action";
import { DEVICE_CONFIG_DATA } from "../../helpers/url_helper";
import { APIClient } from "../../helpers/api_helper";
const api = new APIClient();

const Upgrade = (props) => {
  const isLoadingsetimageversion = useSelector(
    (state) => state?.PacketProker_reducer?.isLoadingsetimageversion
  );

  const dispatch = useDispatch();
  const [reboot, setReboot] = useState("none");
  const [loader, setLoader] = useState("none");
  const [showloading, setshowloading] = useState("none");
  const [selversion, setSelversion] = useState("");
  const deviceIpAddress = useParams().id;
  const deviceosVersion = useParams().osVersion;
  const [switchImage, setSwitchImage] = useState(true);
  const [upgradeImage, setUpgradeImage] = useState(true);
  const [rebootModalOpen, setrebootModalOpen] = useState(false);
  const [rebootingDeviceId, setRebootingDeviceId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  // Reboot
  const [configSave, setConfigSave] = useState(false);

  const handleReboot = useCallback(() => {
    dispatch(
      rebootDevice({
        configsave: configSave ? "true" : "false", // Use the configSave state
        deviceId: deviceIpAddress,
      })
    );
    navigate(process.env.PUBLIC_URL + "/devices");
  }, [dispatch, deviceIpAddress, configSave]);

  const getimageversion = useSelector(
    (state) => state?.PacketProker_reducer?.getimageversion
  );

  const setimageupgrade = useSelector(
    (state) => state?.PacketProker_reducer?.setimageupgrade
  );

  if (Object.values(setimageupgrade).length > 0) {
    if (setimageupgrade.statusCode === 200) {
      setLoader("none");
      setReboot("block");
    }
  }

  useEffect(() => {
    dispatch(
      getImageVersioning({
        deviceId: deviceIpAddress,
      })
    );
    dispatch(
      getLicenseListAction({
        deviceId: deviceIpAddress,
      })
    );
    dispatch(
      addonLicenseKeyAction({
        deviceId: deviceIpAddress,
      })
    );
  }, [dispatch]);

  const [imageLocation, setimageLocation] = useState(false);
  const [modal_list, setmodal_list] = useState(false);
  const tog_list = async () => {
    setmodal_list(!modal_list);
    setimageLocation(false);
  };

  const [modal_list_ulp, setmodal_list_ulp] = useState(false);
  const tog_list_ulp = async () => {
    //setmodal_list_ulp(!modal_list_ulp);
  };
  const [modal_list_upgrade, setmodal_list_upgrade] = useState(false);
  const [modal_list_upgrade2, setmodal_list_upgrade2] = useState(false);
  const tog_list_upgrade = async () => {
    setmodal_list_upgrade(!modal_list_upgrade);
  };
  var currentVer = "";
  var latestVer = "";
  var listofversion = "";
  if (Object.keys(getimageversion).length > 0) {
    currentVer = getimageversion.currentVersion;
    latestVer = getimageversion.nextVersion;
    listofversion += `<option value="#">Select Image</option>`;
    if (
      getimageversion.availableVersion != undefined &&
      getimageversion.availableVersion.length != 0
    ) {
      getimageversion.availableVersion.map((verlist) => {
        listofversion += `<option value="${verlist}">${verlist}</option>`;
      });
    }
  }

  const [modal_edit, setmodal_edit] = useState(false);

  const [modal_delete, setmodal_delete] = useState(false);
  const tog_delete = () => {
    setmodal_delete(!modal_delete);
  };
  const [modal_update, setmodal_update] = useState(false);

  const handleversion = async (event) => {
    if (event.target.value != "#") {
      if (currentVer === event.target.value) {
        toast.info("Selected and Current versions are same.");
      } else {
        setSelversion(event.target.value);
        setmodal_edit(!modal_edit);
      }
    }
  };
  const handleSwitch = () => {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        deviceId: deviceIpAddress,
        imageVersion: selversion,
      }),
    };
    fetch(process.env.REACT_APP_API_URL + "/device/image", options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.statusCode == 200) {
          setmodal_edit(!modal_edit);
          toast.success(data.message, {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 3000,
            toastId: "updateImage",
          });
          dispatch(
            getImageVersioning({
              deviceId: deviceIpAddress,
            })
          );
        } else {
          toast.error(JSON.parse(data.message).errval);
        }
      })
      .catch((error) => toast.error("Something went wrong."));
  };

  const handleSwitchReboot = async () => {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        deviceId: deviceIpAddress,
        imageVersion: selversion,
        reboot: true,
      }),
    };
    fetch(process.env.REACT_APP_API_URL + "/device/image", options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.statusCode == 200) {
          toast.success(data.message);
          navigate(process.env.PUBLIC_URL + "/devices");
          handleReboot();
        } else {
          toast.error(JSON.parse(data.message).errval);
        }
      })
      .catch((error) => toast.error("Something went wrong."));
  };

  const userAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      path: "",
      username: "",
      password: "",
      //configmigration: "yes",
      skipMigration: false,
    },
    onSubmit: async (values) => {
      const options = {
        method: "POST",
        // headers: {
        //   'Content-Type': 'application/json',
        // },
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
        body: JSON.stringify(values),
      };
      setshowloading("block");
      fetch(process.env.REACT_APP_API_URL + "/device/upgrade", options)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          if (data != undefined && data.statusCode == 200) {
            setshowloading("none");
            toast.success(data.message);
            setmodal_list_upgrade(true);
          } else {
            setshowloading("none");
            toast.error(JSON.parse(data.message).errval);
          }
        })
        .catch((error) => {
          toast.error("Something went wrong");
          setshowloading("none");
        });
    },
  });

  const userAddData_ulp = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      copiedImagePath: "",
      //configmigration: "yes",
      skipMigration: false,
    },
    onSubmit: async (values) => {
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      };
      setshowloading("block");
      fetch(process.env.REACT_APP_API_URL + "/device/upgrade", options)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          if (data.statusCode == 200) {
            getImageVersioning({
              deviceId: deviceIpAddress,
            });
            setshowloading("none");
            toast.success(data.message);
            setmodal_list_upgrade(true);
          } else {
            setshowloading("none");
            toast.error(JSON.parse(data.message).errval);
          }
        })
        .catch((error) => {
          toast.error("Image upgrade failed.");
          setshowloading("none");
        });
    },
  });

  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUserId = sessionstoragedata?.id;
  const sessionUsername = sessionstoragedata?.username;

  // Management ip

  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }));
  const getmgmtip = useSelector(
    (state) => state?.PacketProker_reducer?.getmgmtip
  );
  useEffect(() => {
    dispatch(getMGMTIPData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);
  const [modal_list_mgmt, setmodal_list_mgmt] = useState(false);
  const tog_list_mgmt = () => {
    setmodal_list_mgmt(!modal_list_mgmt);
  };
  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );
  const isAdmin = currentUser && currentUser?.roles.includes("ROLE_ADMIN");
  const mgmtIPAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      mgmtIpAddress: "",
      mgmtGatewayIp: "",
    },
    onSubmit: async (values) => {
      // dispatch(createMGMTIPData(values));
      // toast.success("Management IP created successfully!");
      // dispatch(getMGMTIPData(deviceIpAddress));
      // setmodal_list_mgmt(false);
      // navigate(process.env.PUBLIC_URL + "/devices");

      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      };
      fetch(process.env.REACT_APP_API_URL + "/device/set-mgmt-ip", options)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          if (data.statusCode == 200) {
            //history(`/device/${currentDevice}/${currentOsVersion}`);
            setmodal_list_mgmt(false);
            toast.success(data.message);
            navigate(process.env.PUBLIC_URL + "/devices");
          } else {
            setmodal_list_mgmt(true);
            toast.error(JSON.parse(data.message).errval);
          }
        })
        .catch((error) => toast.error("Something went wrong."));
    },
  });

  // License settings

  const [modal_list_licens, setmodal_list_licens] = useState(false);
  const tog_list_licens = () => {
    setmodal_list_licens(!modal_list_licens);
  };
  const deviceCredentials = useSelector(
    (state) => state.DevicesListData.deviceCredentials
  );
  const getlicensedata = useSelector(
    (state) => state.DevicesListData.getlicenselistdata
  );

  var listofaddon = "";
  var listofaddonrange = "";
  if (getlicensedata != undefined) {
    Object.keys(getlicensedata).map((keys) => {
      if (keys.search("license_addon") !== -1) {
        listofaddon += `    
    <h2 style="margin-right: 15px; font-size: 16px; max-width: 70%;">${getlicensedata[keys]}</h2>`;
      } else if (keys.search("addon_license_ports_") !== -1) {
        const licount = keys.split("addon_license_ports_")[1];
        listofaddon += `
    <h2 style="margin-right: 15px; font-size: 16px; max-width: 70%;">Addon${licount} License support : <b>${getlicensedata[keys]}</b> &nbsp;<button type="button" onclick="deleteAddOnLicense(${getlicensedata[keys]})"  className="btn-danger btn-sm  btn">Delete</button></h2>`;
      }
    });
  }

  // Route IP

  const [modal_list_route, setmodal_list_route] = useState(false);
  const tog_list_route = () => {
    setmodal_list_route(!modal_list_route);
  };

  const getrouteip = useSelector(
    (state) => state?.PacketProker_reducer?.getrouteip
  );
  useEffect(() => {
    dispatch(getROUTEIPData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  const addRouteIP = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      routeIpAddress: "",
    },
    onSubmit: async (values) => {
      dispatch(createROUTEIPData(values));
      toast.success("Route added successfully!");
      dispatch(getROUTEIPData(deviceIpAddress));
      setmodal_list_route(false);
      setTimeout(() => {
        dispatch(getROUTEIPData(deviceIpAddress));
      }, 1000);
    },
  });

  // Delete SNMP TRAP config
  const deleteRouteHandler = (routeIpAddress) => {
    dispatch(
      deleteROUTEIP({
        deviceId: deviceIpAddress,
        routeIpAddress: routeIpAddress,
      })
    );
    toast.success("Route Deleted Successfully!");
    dispatch(getROUTEIPData(deviceIpAddress));
  };
  const ReloadSNMPCommunity = () => {
    dispatch(getROUTEIPData(deviceIpAddress));
  };

  // License Management

  // Add License
  const history = useNavigate();
  const [modal_list1, setmodal_list1] = useState(false);

  const [currentDevice, setCurrentDevice] = useState("");
  const [currentOsVersion, setCurrentOsVersion] = useState("");

  const tog_list1 = () => {
    //setmodal_list1(!modal_list1);
  };
  const addDeviceLicense = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      license: "",
    },
    onSubmit: async (values) => {
      // Set license key
      values.deviceId = deviceIpAddress;
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      };
      fetch(process.env.REACT_APP_API_URL + "/device/config-license", options)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          if (data.statusCode == 200) {
            //history(`/device/${currentDevice}/${currentOsVersion}`);
            toast.success(data.message);
            setmodal_list1(false);
            dispatch(
              getLicenseListAction({
                deviceId: deviceIpAddress,
              })
            );
          } else {
            setmodal_list1(true);
            toast.error(JSON.parse(data.message).errval);
          }
        })
        .catch((error) => toast.error("Something went wrong."));
    },
  });

  // path change

  const handleImageLocation = () => {
    setimageLocation(!imageLocation);
  };

  const addLicenseKey = (device, osversion) => {
    setCurrentDevice(device);
    setCurrentOsVersion(osversion);
  };

  const verifyDeviceLicense = (deviceID, osVersion) => {
    setCurrentDevice(deviceID);
    setCurrentOsVersion(osVersion);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        deviceId: deviceID,
      }),
    };
    fetch(process.env.REACT_APP_API_URL + "/device/validate-license", options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.isLicensed == true) {
          history(`/device/${deviceID}/${osVersion}`);
        } else {
          setmodal_list1(!modal_list1);
        }
      })
      .catch((error) => toast.error("License validation error."));
  };

  // Addon License

  // Add License
  const [modal_addon, setmodal_addon] = useState(false);

  const tog_addon = () => {
    //setmodal_list1(!modal_list1);
  };
  const addAddonLicense = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      license: "",
    },
    onSubmit: async (values) => {
      // Set license key
      values.deviceId = deviceIpAddress;
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      };
      fetch(process.env.REACT_APP_API_URL + "/device/license-addon", options)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          if (data.statusCode == 200) {
            setmodal_addon(false);
            toast.success(data.message);
            dispatch(
              getLicenseListAction({
                deviceId: deviceIpAddress,
              })
            );
          } else {
            setmodal_addon(true);
            toast.error(JSON.parse(data.message).errval);
          }
        })
        .catch((error) => toast.error("Something went wrong."));
    },
  });

  // Update license

  // Add License
  const [modal_updatelicense, setmodal_updatelicense] = useState(false);

  const tog_updatelicense = () => {
    //setmodal_updatelicense(!modal_updatelicense);
  };
  const updateDeviceLicense = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      license: "",
      isUpdate: true,
    },
    onSubmit: async (values) => {
      // Set license key
      values.deviceId = deviceIpAddress;
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      };
      fetch(process.env.REACT_APP_API_URL + "/device/config-license", options)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          if (data.statusCode == 200) {
            //history(`/device/${currentDevice}/${currentOsVersion}`);
            toast.success(data.message);
            setmodal_updatelicense(false);
            dispatch(
              getLicenseListAction({
                deviceId: deviceIpAddress,
              })
            );
          } else {
            setmodal_updatelicense(true);
            toast.error(JSON.parse(data.message).errval);
          }
        })
        .catch((error) => toast.error("Something went wrong."));
    },
  });

  // Delete license

  const deleteDeviceLicense = () => {
    const options = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        deviceId: deviceIpAddress,
      }),
    };
    fetch(process.env.REACT_APP_API_URL + "/device/license", options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.statusCode == 200) {
          toast.success(data.message);
          dispatch(
            getLicenseListAction({
              deviceId: deviceIpAddress,
            })
          );
        } else {
          toast.error(JSON.parse(data.message).errval);
        }
      })
      .catch((error) => toast.error("Something went wrong."));
  };

  // delete add-on license

  const deleteAddOnLicense = (addonlicense) => {
    const options = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        deviceId: deviceIpAddress,
        license: addonlicense,
      }),
    };
    fetch(process.env.REACT_APP_API_URL + "/device/license-addon", options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.statusCode == 200) {
          toast.success(data.message);
          dispatch(
            getLicenseListAction({
              deviceId: deviceIpAddress,
            })
          );
        } else {
          toast.error(JSON.parse(data.message).errval);
        }
      })
      .catch((error) => toast.error("Something went wrong."));
    dispatch(
      addonLicenseKeyAction({
        deviceId: deviceIpAddress,
      })
    );
  };
  // Save config
  const saveConfig = () => {
    const payload = {
      deviceId: deviceIpAddress,
    };
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    };
    api.create(DEVICE_CONFIG_DATA, payload)
      .then((response) => {
        return response;
      })
      .then((data) => {
        if (data.status == 200) {
          toast.success("Configuration saved successfully");
        } else {
          toast.error("Configuration Failed.");
        }
      })
      .catch((error) => toast.error("Something went wrong."));
  };
  return (
    <React.Fragment>
      <Row className="mb-3">
        <Col lg={12} className="pt-2">
          <div
            style={{
              width: "100%",
              position: "fixed",
              inset: "0px",
              height: "100%",
              top: "0",
              zIndex: 9999,
              background: "rgb(0 0 0 / 80%)",
              color: "white",
              paddingTop: "20%",
              textAlign: "center",
              display: showloading,
            }}
          >
            {" "}
            <Loader /> Upgrading Image
          </div>

          <Card>
            <CardHeader>
              <h4 className="card-title mb-0">
                Settings &nbsp;
                <i className="ri-information-line" id="tranceivee43"></i>
                <UncontrolledTooltip placement="bottom" target="tranceivee43">
                  change image version and upgrade new image
                </UncontrolledTooltip>
              </h4>

              <Button
                type="button"
                className="btn-success  btn-sm btn float-right"
                style={{ position: "absolute", right: "10px" }}
                onClick={() => saveConfig()}
              >
                Save Config
              </Button>
            </CardHeader>
            <CardBody>
              <table>
                <tr style={{ lineHeight: "40px" }}>
                  <td style={{ minWidth: "200px" }}>Management IP</td>
                  <td style={{ minWidth: "40px" }}>:</td>
                  <td style={{ display: "-webkit-inline-box" }}>
                    <p style={{ fontSize: "18px" }}>{deviceIpAddress}</p>
                    &nbsp;
                    <Button
                      type="button"
                      className="btn-success  btn-sm btn"
                      onClick={() => tog_list_mgmt()}
                      id="addnewdevices"
                      disabled={!isAdmin}
                    >
                      Update Management IP
                    </Button>
                    <UncontrolledTooltip
                      placement="bottom"
                      target="addnewdevices"
                    >
                      Update device management ip
                    </UncontrolledTooltip>
                  </td>
                </tr>
                <tr style={{ lineHeight: "40px" }}>
                  <td style={{ minWidth: "200px" }}>Software License</td>
                  <td style={{ minWidth: "40px" }}>:</td>
                  <td style={{ marginBottom: "0px", lineHeight: "26px" }}>
                    <p
                      style={{
                        marginBottom: "0px",
                        lineHeight: "26px",
                        maxWidth: "75%",
                      }}
                    >
                      {getlicensedata?.statusCode != 400 ? (
                        <>
                          Basic License support :{" "}
                          <b>{getlicensedata?.base_license_ports}</b>&nbsp;
                          <button
                            onClick={() => setmodal_updatelicense(true)}
                            type="button"
                            className="btn-info btn-sm  btn"
                          >
                            Update
                          </button>
                          &nbsp;
                          {/* <button onClick={()=>deleteDeviceLicense()} type="button"
                        className="btn-danger btn-sm  btn">Delete</button><br></br> */}
                          <b>{getlicensedata?.license_key}</b>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => setmodal_list1(true)}
                            type="button"
                            className="btn-success btn-sm  btn"
                          >
                            Add License
                          </button>
                        </>
                      )}
                    </p>
                  </td>
                </tr>
                {/*<tr style={{lineHeight:"40px",marginRight: "15px", fontSize: "16px",maxWidth:"70%" }} dangerouslySetInnerHTML={{ __html: listofaddon }} >
                
                </tr> 
                <tr style={{lineHeight:"40px",marginRight: "15px", fontSize: "16px",maxWidth:"70%" }} dangerouslySetInnerHTML={{ __html: listofaddonrange }} >
                
                </tr> */}
                {/* <tr style={{lineHeight:"40px",marginRight: "15px", fontSize: "16px",maxWidth:"70%" }}>
                <td style={{minWidth:"200px"}}>AddOn License</td>
                <td  style={{minWidth:"40px"}}>:</td>
                  <td  dangerouslySetInnerHTML={{ __html: listofaddon }}></td>
                </tr> */}
                <tr
                  style={{
                    lineHeight: "40px",
                    marginRight: "15px",
                    maxWidth: "70%",
                  }}
                >
                  <td>AddOn License</td>
                  <td>:</td>
                  <td>
                    {Object.keys(getlicensedata).map((keys, index) =>
                      keys.search("license_addon") !== -1 ? (
                        <>
                          <p
                            key={index}
                            style={{ marginBottom: "0px", lineHeight: "26px" }}
                          >
                            Addon {keys.split("license_addon")[1]} License
                            support :{" "}
                            <b>
                              {
                                getlicensedata[
                                  "addon_license_ports_" +
                                    keys.split("license_addon")[1]
                                ]
                              }
                            </b>{" "}
                            <button
                              type="button"
                              onClick={() =>
                                deleteAddOnLicense(
                                  getlicensedata[
                                    "license_addon" +
                                      keys.split("license_addon")[1]
                                  ]
                                )
                              }
                              className="btn-danger btn-sm  btn"
                            >
                              Delete
                            </button>
                          </p>
                          <p
                            key={index}
                            style={{
                              marginBottom: "0px",
                              lineHeight: "26px",
                              maxWidth: "75%",
                            }}
                          >
                            <b>{getlicensedata[keys]}</b>
                          </p>
                        </>
                      ) : (
                        <> </>
                      )
                    )}
                  </td>
                </tr>
                <tr style={{ lineHeight: "40px" }}>
                  <td></td>
                  <td>:</td>
                  <td>
                    <button
                      onClick={() => setmodal_addon(true)}
                      type="button"
                      className="btn-success btn-sm  btn"
                    >
                      Add new add-on license
                    </button>
                  </td>
                </tr>
                <tr style={{ lineHeight: "40px" }}>
                  <td style={{ minWidth: "200px" }}>Current Version</td>
                  <td style={{ minWidth: "40px" }}>:</td>
                  <td>
                    <b>{currentVer}</b>
                  </td>
                </tr>
                <tr style={{ lineHeight: "40px" }}>
                  <td style={{ minWidth: "200px" }}>Next Version</td>
                  <td style={{ minWidth: "40px" }}>:</td>
                  <td>
                    <b>{latestVer}</b>
                  </td>
                </tr>
                <tr style={{ lineHeight: "40px" }}>
                  <td style={{ minWidth: "200px" }}>Available Version</td>
                  <td style={{ minWidth: "40px" }}>:</td>
                  <td>
                    <select
                      style={{ maxWidth: "500px" }}
                      className="form-select"
                      data-trigger
                      name="available_version"
                      onChange={(event) => handleversion(event)}
                      dangerouslySetInnerHTML={{ __html: listofversion }}
                      required
                    ></select>
                  </td>
                </tr>
                <tr style={{ lineHeight: "40px" }}>
                  <td style={{ minWidth: "200px" }}>Upgrade Image</td>
                  <td style={{ minWidth: "40px" }}>:</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-success align-items-center gap-1"
                      style={{ margin: "auto" }}
                      onClick={() => tog_list()}
                      id="upgradeimages"
                    >
                      Upgrade Image
                    </button>
                  </td>
                </tr>
              </table>
            </CardBody>
          </Card>
        </Col>
      </Row>
      <ToastContainer />

      {/* Add Modal */}
      <Modal
        size="lg"
        isOpen={modal_list}
        toggle={() => {
          tog_list();
        }}
        centered
        id="imgUpgrade2"
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list();
          }}
        >
          Image Upgrade
        </ModalHeader>
        {imageLocation == false ? (
          <>
            <form
              className="tablelist-form"
              onSubmit={(e) => {
                e.preventDefault();
                userAddData_ulp.handleSubmit();
                return false;
              }}
              action="#"
            >
              <ModalBody>
                <div
                  className="mt-3 mt-lg-0"
                  style={{ margin: "auto", display: "table" }}
                >
                  <table>
                    <tr>
                      <td>Image Path</td>
                      <td>:</td>
                      <td width="500px" style={{ display: "flex" }}>
                        <select
                          className="form-select"
                          data-trigger
                          name="locationtype"
                          style={{ maxWidth: "100px" }}
                          onChange={() => handleImageLocation()}
                          required
                        >
                          <option value="true" selected>
                            Local
                          </option>
                          <option value="false">Server</option>
                        </select>
                        <input
                          type="text"
                          id="copiedImagePath"
                          className="form-control"
                          onChange={userAddData_ulp.handleChange}
                          onBlur={userAddData_ulp.handleBlur}
                          placeholder="Enter local image path"
                          required
                          width="400px"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td>Restore Config</td>
                      <td>:</td>
                      <td>
                        <select
                          className="form-select"
                          data-trigger
                          name="skipMigration"
                          onChange={userAddData_ulp.handleChange}
                          onBlur={userAddData_ulp.handleBlur}
                          required
                        >
                          <option value="false" selected>
                            Yes
                          </option>
                          <option value="true">No</option>
                        </select>
                      </td>
                    </tr>
                  </table>
                </div>
              </ModalBody>
              <ModalFooter>
                <div className="hstack gap-2 justify-content-end">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setmodal_list(false);
                      setimageLocation(false);
                    }}
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-success"
                    id="add-btn"
                  >
                    Upgrade
                  </button>
                  {/* <button type="button" className="btn btn-success" id="edit-btn">
                Upgrade
              </button> */}
                </div>
              </ModalFooter>
            </form>
          </>
        ) : (
          <>
            <form
              className="tablelist-form"
              onSubmit={(e) => {
                e.preventDefault();
                userAddData.handleSubmit();
                return false;
              }}
              action="#"
            >
              <ModalBody>
                <div
                  className="mt-3 mt-lg-0"
                  style={{ margin: "auto", display: "table" }}
                >
                  <table>
                    <tr>
                      <td>Image Path</td>
                      <td>:</td>
                      <td width="500px" style={{ display: "flex" }}>
                        <select
                          className="form-select"
                          data-trigger
                          name="locationtype"
                          style={{ maxWidth: "100px" }}
                          onChange={() => handleImageLocation()}
                          required
                        >
                          <option value="true" selected>
                            Local
                          </option>
                          <option value="false">Server</option>
                        </select>
                        <input
                          type="text"
                          id="path"
                          className="form-control"
                          onChange={userAddData.handleChange}
                          onBlur={userAddData.handleBlur}
                          placeholder="example  :  < IP:Image-location >"
                          required
                          width="400px"
                        />
                      </td>
                    </tr>

                    <tr>
                      <td>User Name</td>
                      <td>:</td>
                      <td>
                        <input
                          type="text"
                          id="username"
                          className="form-control"
                          onChange={userAddData.handleChange}
                          onBlur={userAddData.handleBlur}
                          placeholder="Enter Username"
                          required
                        />
                        <i style={{ fontSize: "12px", fontWeight: "lighter" }}>
                          ***Please enter the Username for the server
                        </i>
                      </td>
                    </tr>
                    <tr>
                      <td>Password</td>
                      <td>:</td>
                      <td>
                        <input
                          type={showPassword ? "text" : "password"}
                          id="password"
                          className="form-control"
                          onChange={userAddData.handleChange}
                          onBlur={userAddData.handleBlur}
                          placeholder="Enter Password"
                          required
                        />
                        <i style={{ fontSize: "12px", fontWeight: "lighter" }}>
                          ***Please enter the Password for the server
                        </i>
                      </td>
                    </tr>
                    <tr>
                      <td>Restore Config</td>
                      <td>:</td>
                      <td>
                        <select
                          className="form-select"
                          data-trigger
                          name="skipMigration"
                          onChange={userAddData.handleChange}
                          onBlur={userAddData.handleBlur}
                          required
                        >
                          <option value="false" selected>
                            Yes
                          </option>
                          <option value="true">No</option>
                        </select>
                      </td>
                    </tr>
                  </table>
                </div>
              </ModalBody>
              <ModalFooter>
                <div className="hstack gap-2 justify-content-end">
                  {/* <button
                type="button"
                className="btn btn-link"
                onClick={() => {
                  setmodal_list(false)
                  setmodal_list_ulp(true)
                }}
              >
                Choose image from local path
              </button> */}
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setmodal_list(false);
                      setimageLocation(false);
                    }}
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-success"
                    id="add-btn"
                  >
                    Upgrade
                  </button>

                  {/* <button type="button" className="btn btn-success" id="edit-btn">
                Upgrade
              </button> */}
                </div>
              </ModalFooter>
            </form>
          </>
        )}
      </Modal>

      <ToastContainer />
      {/* Edit Modal */}
      <Modal isOpen={modal_edit} id="imgVersioning">
        <ModalHeader
          className="bg-light p-3"
          toggle={() => setmodal_edit(false)}
        >
          Image Versioning
        </ModalHeader>

        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3">
              <h4>Are you sure you want to switch to this image?</h4>
              <p>{selversion}</p>
              <p>
                <i>
                  **Switch : "Next" boot-up image shall be set with this new
                  image.
                </i>
              </p>
              <p>
                <i>
                  **Switch & Reboot: Device will be installed with this new
                  image
                </i>
              </p>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_edit(false)}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="switch"
                onClick={() => {
                  handleSwitch();
                }}
              >
                Switch
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="switchreboot"
                onClick={() => {
                  handleSwitchReboot();
                }}
              >
                Switch & Reboot
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>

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

      {/* upgrade Modal */}
      <Modal size="lg" isOpen={modal_list_upgrade} centered id="imgUpgrade">
        <ModalHeader
          className="bg-light p-3"
          toggle={() => setmodal_list_upgrade(false)}
        >
          Image Upgrade
        </ModalHeader>

        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div
              className="mt-3 mt-lg-0"
              style={{ margin: "auto", display: "table" }}
            >
              Are you sure want to reboot {deviceIpAddress}?
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list_upgrade(false)}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="add-btn"
                onClick={() => handleReboot()}
              >
                Reboot
              </button>
              {/* <button type="button" className="btn btn-success" id="edit-btn">
                Upgrade
              </button> */}
            </div>
          </ModalFooter>
        </form>
      </Modal>

      {/* Management list */}

      <Modal
        isOpen={modal_list_mgmt}
        toggle={() => {
          tog_list_mgmt();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list_mgmt();
          }}
        >
          Add Management IP
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            mgmtIPAddData.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3" id="modal-id" style={{ display: "none" }}>
              <label htmlFor="id-field" className="form-label">
                deviceId
              </label>
              <input
                type="text"
                id="deviceId"
                className="form-control"
                placeholder="ID"
                readOnly
              />
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                Management IP
              </label>
              <input
                type="text"
                id="mgmtIpAddress"
                className="form-control"
                onChange={mgmtIPAddData.handleChange}
                onBlur={mgmtIPAddData.handleBlur}
                placeholder="Enter Management IP"
                required
              />
            </div>
            <div className="mb-3 mt-3">
              <label htmlFor="phoneNumber" className="form-label">
                mgmtGatewayIp
              </label>
              <input
                type="text"
                id="mgmtGatewayIp"
                className="form-control"
                onChange={mgmtIPAddData.handleChange}
                onBlur={mgmtIPAddData.handleBlur}
                placeholder="Enter Management IP"
                required
              />
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list_mgmt(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Add
              </button>
              {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
            </div>
          </ModalFooter>
        </form>
      </Modal>

      {/* route ip */}

      <Modal
        isOpen={modal_list_route}
        toggle={() => {
          tog_list_route();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list_route();
          }}
        >
          Add Route IP
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            addRouteIP.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3" id="modal-id" style={{ display: "none" }}>
              <label htmlFor="id-field" className="form-label">
                deviceId
              </label>
              <input
                type="text"
                id="deviceId"
                className="form-control"
                placeholder="ID"
                readOnly
              />
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                Route IP Address
              </label>
              <input
                type="text"
                id="routeIpAddress"
                className="form-control"
                onChange={addRouteIP.handleChange}
                onBlur={addRouteIP.handleBlur}
                placeholder="Enter Route IP"
                required
              />
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list_route(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Add
              </button>
              {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
            </div>
          </ModalFooter>
        </form>
      </Modal>
      {/* Licese module */}

      <Modal
        isOpen={modal_list1}
        toggle={() => {
          tog_list1();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            setmodal_list1(false);
          }}
        >
          Add Device License
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            addDeviceLicense.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3" id="modal-id" style={{ display: "none" }}>
              <label htmlFor="id-field" className="form-label">
                deviceId
              </label>
              <input
                type="text"
                id="deviceId"
                className="form-control"
                placeholder="ID"
                value={deviceIpAddress}
                readOnly
              />
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                License
              </label>
              <input
                type="text"
                id="license"
                className="form-control"
                onChange={addDeviceLicense.handleChange}
                onBlur={addDeviceLicense.handleBlur}
                placeholder="Enter License"
                required
              />
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list1(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Add License
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>

      {/* update license */}

      <Modal
        isOpen={modal_updatelicense}
        toggle={() => {
          tog_updatelicense();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            setmodal_updatelicense(false);
          }}
        >
          Update Device License
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            updateDeviceLicense.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3" id="modal-id" style={{ display: "none" }}>
              <label htmlFor="id-field" className="form-label">
                deviceId
              </label>
              <input
                type="text"
                id="deviceId"
                className="form-control"
                placeholder="ID"
                value={deviceIpAddress}
                readOnly
              />
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                License
              </label>
              <input
                type="text"
                id="license"
                className="form-control"
                onChange={updateDeviceLicense.handleChange}
                onBlur={updateDeviceLicense.handleBlur}
                placeholder="Enter License"
                required
              />
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_updatelicense(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Update License
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>

      {/* Add on Licese module */}

      <Modal
        isOpen={modal_addon}
        toggle={() => {
          tog_addon();
        }}
        centered
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => setmodal_addon(false)}
        >
          Add Add-On License
        </ModalHeader>
        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            addAddonLicense.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div className="mb-3" id="modal-id" style={{ display: "none" }}>
              <label htmlFor="id-field" className="form-label">
                deviceId
              </label>
              <input
                type="text"
                id="deviceId"
                className="form-control"
                placeholder="ID"
                value={deviceIpAddress}
                readOnly
              />
            </div>
            <div>
              <label htmlFor="role" className="form-label">
                Add-on License
              </label>
              <input
                type="text"
                id="license"
                className="form-control"
                onChange={addAddonLicense.handleChange}
                onBlur={addAddonLicense.handleBlur}
                placeholder="Enter Add-on License"
                required
              />
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_addon(false)}
              >
                Close
              </button>
              <button type="submit" className="btn btn-success" id="add-btn">
                Add addon License
              </button>
            </div>
          </ModalFooter>
        </form>
      </Modal>
      {/* upgrade from local path */}

      {/* Add Modal */}
      <Modal
        size="lg"
        isOpen={modal_list_ulp}
        toggle={() => {
          tog_list_ulp();
        }}
        centered
        id="imgUpgrade_ulp"
      >
        <ModalHeader
          className="bg-light p-3"
          toggle={() => {
            tog_list_ulp();
          }}
        >
          Upgrade image from local path
        </ModalHeader>

        <form
          className="tablelist-form"
          onSubmit={(e) => {
            e.preventDefault();
            userAddData_ulp.handleSubmit();
            return false;
          }}
          action="#"
        >
          <ModalBody>
            <div
              className="mt-3 mt-lg-0"
              style={{ margin: "auto", display: "table" }}
            >
              <table>
                <tr>
                  <td>Local Path</td>
                  <td>:</td>
                  <td width="500px">
                    <input
                      type="text"
                      id="copiedImagePath"
                      className="form-control"
                      onChange={userAddData_ulp.handleChange}
                      onBlur={userAddData_ulp.handleBlur}
                      placeholder="Enter local image path"
                      required
                      width="400px"
                    />
                  </td>
                </tr>
                <tr>
                  <td>Restore Config</td>
                  <td>:</td>
                  <td>
                    <select
                      className="form-select"
                      data-trigger
                      name="skipMigration"
                      onChange={userAddData_ulp.handleChange}
                      onBlur={userAddData_ulp.handleBlur}
                      required
                    >
                      <option value="false" selected>
                        Yes
                      </option>
                      <option value="true">No</option>
                    </select>
                  </td>
                </tr>
              </table>
            </div>
          </ModalBody>
          <ModalFooter>
            <div className="hstack gap-2 justify-content-end">
              <button
                type="button"
                className="btn btn-link"
                onClick={() => {
                  setmodal_list_ulp(false);
                  setmodal_list(true);
                }}
              >
                Choose image from external path
              </button>
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setmodal_list_ulp(false)}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success"
                id="add-btn"
                onClick={() => tog_list_ulp()}
              >
                Upgrade
              </button>
              {/* <button type="button" className="btn btn-success" id="edit-btn">
                Upgrade
              </button> */}
            </div>
          </ModalFooter>
        </form>
      </Modal>
    </React.Fragment>
  );
};

export default Upgrade;
