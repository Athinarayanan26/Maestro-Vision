import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  ListGroup,
  ListGroupItem,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import { AiTwotoneStar } from "react-icons/ai";
import * as Yup from "yup";
import { useFormik } from "formik";

import BreadCrumb from "../../Components/Common/BreadCrumb";
import SimpleBar from "simplebar-react";
import { Link } from "react-router-dom";
import List from "list.js";
//Import Flatepicker
import Flatpickr from "react-flatpickr";
//redux
import { useSelector, useDispatch } from "react-redux";

import { deleteDevicesData, getDevicesData } from "../../store/DevicesList/action";
const InventoryManagementList = () => {
  const [modal_list, setmodal_list] = useState(false);
  const [deviceType, setDeviceType] = useState("S");
  const [deviceList, setDeviceList] = useState([]);
  const [checkedDevices, setCheckedDevices] = useState([]);
  const dispatch = useDispatch();

  const tog_list = () => {
    setmodal_list(!modal_list);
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
      console.log(values);
      // dispatch(userForgetPassword(values, props.history));
    },
  });

  const handleChange = (event) => {
    setDeviceType(event.target.value);
  };
  const token = JSON.parse(sessionStorage.getItem("authUser")) ? JSON.parse(sessionStorage.getItem("authUser")).token : null;

  const handleSubmit = (event) => {
    event.preventDefault();
    let formData;
    if (event.target.elements["device-type-field"].value === "S") {
      formData = {
        ipAddress: event.target.elements["ip-address-field"].value,
        username: event.target.elements["username"].value,
        password: event.target.elements["password"].value,
      };
    } else if (event.target.elements["device-type-field"].value === "M") {
      formData = {
        startIp: event.target.elements["start-ip-field"].value,
        endIp: event.target.elements["end-ip-field"].value,
        username: event.target.elements["username"].value,
        password: event.target.elements["password"].value,
      };
    }
    fetch("http://localhost:8081/device", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(formData),
    }).then(() => {
      setmodal_list(false);
      fetchDevices();
    });
  };

  const fetchDevices = async () => {
    const response = await fetch("http://localhost:8081/device");
    const items = await response.json();
    console.log("items", items);
    setDeviceList(items);
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const deleteDevicesById = () => {
    console.log(checkedDevices);
  };

  const deleteDevices = async (deviceId) => {
    await dispatch(deleteDevicesData(deviceId));
    dispatch(getDevicesData());
  };

  const filteredDevicesList = useSelector(
    (state) => state.DevicesListData.getDevicesData
  );

  useEffect(() => {
    setDeviceList(filteredDevicesList)
  }, [filteredDevicesList])
  return (
    <React.Fragment>
      <Row>
        <Col lg={12}>
          <Card>
            <CardHeader>
              <h4 className="card-title mb-0">Inventory Management</h4>
            </CardHeader>

            <CardBody>
              <div id="deviceList">
                <Row className="g-4 mb-3">
                  <Col className="col-sm-auto">
                    <div>
                      <Button
                        color="success"
                        className="add-btn me-1"
                        onClick={() => tog_list()}
                        id="create-btn"
                      >
                        <i className="ri-add-line align-bottom me-1"></i> Add
                      </Button>
                      <Button
                        className="btn btn-soft-danger"
                        // onClick="deleteMultiple()"
                      >
                        <i className="ri-delete-bin-2-line"></i>
                      </Button>
                    </div>
                  </Col>
                  <Col className="col-sm">
                    <div className="d-flex justify-content-sm-end">
                      <div className="search-box ms-2">
                        <input
                          type="text"
                          className="form-control search"
                          placeholder="Search..."
                        />
                        <i className="ri-search-line search-icon"></i>
                      </div>
                    </div>
                  </Col>
                </Row>

                <div className="table-responsive table-card mt-3 mb-1">
                  <table
                    className="table align-middle table-nowrap"
                    id="customerTable"
                  >
                    <thead className="table-light">
                      <tr>
                        <th scope="col" style={{ width: "50px" }}>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id="checkAll"
                              value="option"
                            />
                          </div>
                        </th>
                        <th className="sort" data-sort="device_ip">
                          Node Name
                        </th>
                        <th className="sort" data-sort="os_version">
                          Vendor
                        </th>
                        <th className="sort" data-sort="os_version">
                          OS
                        </th>
                        <th className="sort" data-sort="os_version">
                          MAC Address
                        </th>
                        <th className="sort" data-sort="os_version">
                          Model
                        </th>
                        <th className="sort" data-sort="action">
                          System Info
                        </th>
                        <th className="sort" data-sort="os_version">
                          State
                        </th>
                        <th className="sort" data-sort="action">
                          Action
                        </th>
                       
                      </tr>
                    </thead>
                    <tbody className="list form-check-all">
                      {deviceList?.map((item, index) => (
                        <tr key={index}>
                          <th scope="row">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                name="chk_child"
                                value={item.deviceId}
                                onChange={(event) => {
                                  setCheckedDevices((dvs) => {
                                    console.log(
                                      dvs.includes(event.target.value)
                                    );
                                    return dvs.includes(event.target.value)
                                      ? dvs.filter((device) => {
                                          return device !== event.target.value;
                                        })
                                      : [...checkedDevices, event.target.value];
                                  });
                                  deleteDevicesById();
                                }}
                              />
                            </div>
                          </th>
                          <td>{item?.deviceId}</td>
                          <td>{item?.systemInfo?.vendor}</td>
                          <td>{item?.osVersion}</td>
                          <td>{item?.systemInfo?.mac}</td>
                          <td>{item?.systemInfo?.['platform-name']}</td>
                          <td>{item?.osVersion}</td>
                          <td>{item?.status}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <div className="edit">
                                <button
                                  className="btn btn-sm btn-success edit-item-btn"
                                  data-bs-toggle="modal"
                                  data-bs-target="#showModal"
                                >
                                  Details
                                </button>
                              </div>
                              <div className="remove">
                                <button
                                  className="btn btn-sm btn-danger remove-item-btn"
                                  data-bs-toggle="modal"
                                  data-bs-target="#deleteRecordModal"
                                  onClick={() => deleteDevices(item.deviceId)}
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="noresult" style={{ display: "none" }}>
                    <div className="text-center">
                      <lord-icon
                        src="https://cdn.lordicon.com/msoeawqm.json"
                        trigger="loop"
                        colors="primary:#121331,secondary:#08a88a"
                        style={{ width: "75px", height: "75px" }}
                      ></lord-icon>
                      <h5 className="mt-2">Sorry! No Result Found</h5>
                      <p className="text-muted mb-0">
                        We've searched more than 150+ Orders We did not find any
                        orders for you search.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-end">
                  <div className="pagination-wrap hstack gap-2">
                    <Link className="page-item pagination-prev disabled" to="#">
                      Previous
                    </Link>
                    <ul className="pagination listjs-pagination mb-0"></ul>
                    <Link className="page-item pagination-next" to="#">
                      Next
                    </Link>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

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
          // onSubmit={(e) => {
          //   e.preventDefault()
          //   deviceManagementForm.handleSubmit()
          // return false;
          // }}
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
            {deviceType === "S" && (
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
                />
              </div>
            )}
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
                  />
                </div>
              </>
            )}
            <FormGroup>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                placeholder="username"
                type="text"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="password">Password</Label>
              <Input id="password" placeholder="password" type="password" />
            </FormGroup>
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
              <button type="submit" className="btn btn-success" id="add-btn">
                Add Devices
              </button>
              {/* <button type="button" className="btn btn-success" id="edit-btn">Update</button> */}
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
    </React.Fragment>
  );
};

export default InventoryManagementList;
