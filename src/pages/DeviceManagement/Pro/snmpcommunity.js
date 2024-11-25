import { React, useEffect, useState } from "react";
import Loader from "../../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { IoReloadCircleOutline } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import {
  Card,
  CardBody,
  CardHeader,
  Table,
  UncontrolledTooltip,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Button,
} from "reactstrap";

import {
  getSNMPCOMMData,
  createSNMPCOMMData,
  deleteSNMPCOMM,
  getSNMPTRAPData,
  createSNMPTRAPData,
  deleteSNMPTRAP,
  putSNMPTRAPData,
} from "../../../store/PacketProker/action";
import { Row, Container, Col } from "react-bootstrap";
const SNMPCommunity = (props) => {
  document.title = "MV-NMS | SNMP Community";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceOsVersion = useParams().osVersion;
  const [modal_list, setmodal_list] = useState(false);
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const { user, success, error } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }));
  const getsnmpdatalist = useSelector(
    (state) => state?.PacketProker_reducer?.getsnmpcomm
  );
  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }));
  useEffect(() => {
    dispatch(getSNMPCOMMData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  const snmpAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      community: "",
      type: "RW",
    },
    onSubmit: async (values) => {
      dispatch(createSNMPCOMMData(values));
      toast.success("SNMP Updated Successfully!");
      dispatch(getSNMPCOMMData(deviceIpAddress));
      setmodal_list(false);
      setTimeout(() => {
        dispatch(getSNMPCOMMData(deviceIpAddress));
      }, 1000);
    },
  });

  // Delete SNMP TRAP config
  const deleteSNMPconfig_com = (community) => {
    dispatch(
      deleteSNMPCOMM({
        deviceId: deviceIpAddress,
        community: community,
      })
    );
    toast.success("SNMP Community Deleted Successfully!");
    dispatch(getSNMPCOMMData(deviceIpAddress));
    setTimeout(() => {
      dispatch(getSNMPCOMMData(deviceIpAddress));
    }, 1000);
  };
  const ReloadSNMPCommunity = () => {
    dispatch(getSNMPCOMMData(deviceIpAddress));
  };
  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUserId = sessionstoragedata?.id;
  const sessionUsername = sessionstoragedata?.username;

  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );
  const isAdmin = currentUser && currentUser?.roles.includes("ROLE_ADMIN");


  // SNMP Trap
  const [modal_list_snmptrap, setmodal_list_snmptrap] = useState(false);
  const tog_list_snmptrap = () => {
    setmodal_list_snmptrap(!modal_list_snmptrap);
  };
  const [modal_edit_snmptrap, setmodal_edit_snmptrap] = useState(false);
  const tog_edit_snmptrap = () => {
    setmodal_edit_snmptrap(!modal_edit_snmptrap);
  };
  // version, destIpAddress, destPort, vrf, community
  const [editversion, setEditversion] = useState("");
  const [editdestIpAddress, setEditdestIpAddress] = useState("");
  const [editdestPort, setEditdestPort] = useState("");
  const [editvrf, setEditvrf] = useState("");
  const [editcommunity, setEditcommunity] = useState("");

  const editUserData = { username: "", email: ",", phoneNumber: "" };
  const getsnmptrapdatalist = useSelector(
    (state) => state?.PacketProker_reducer?.getsnmptrap
  );
  const deletesnmpdatalist = useSelector(
    (state) => state?.PacketProker_reducer?.deletesnmptrap
  );
  useEffect(() => {
    dispatch(getSNMPTRAPData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  const userAddDatasnmptrap = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,
      version: "",
      destIpAddress: "",
      destPort: "",
      vrf: "",
      community: "",
    },
    onSubmit: async (values) => {
      dispatch(createSNMPTRAPData(values));
      dispatch(getSNMPTRAPData(deviceIpAddress));
    },
  });

  // Edit SNMP TRAP config
  const editSNMPconfig = (version, destIpAddress, destPort, vrf, community) => {
    setEditversion(version);
    setEditdestIpAddress(destIpAddress);
    setEditdestPort(destPort);
    setEditvrf(vrf);
    setEditcommunity(community);

    setmodal_edit_snmptrap(!modal_edit_snmptrap);
  };

  const snmpUpdateData = useFormik({
    enableReinitialize: true,
    initialValues: {
      deviceId: deviceIpAddress,
      version: editversion,
      destIpAddress: editdestIpAddress,
      destPort: editdestPort,
      vrf: editvrf,
      community: editcommunity,
    },
    onSubmit: async (values) => {
      dispatch(putSNMPTRAPData(values));
      dispatch(getSNMPTRAPData(deviceIpAddress));
      toast.success("SNMP Updated Successfully!");
      setmodal_edit_snmptrap(!modal_edit_snmptrap);
    },
  });

  // Delete SNMP TRAP config
  const deleteSNMPconfig = (version) => {
    dispatch(
      deleteSNMPTRAP({
        deviceId: deviceIpAddress,
        version: version,
      })
    );
  };


  return (
    <>
      <Container fluid className="mt-4">
        <Row>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">SNMP Community</h4>
                <div
                  className="col-auto"
                  style={{ right: "10px", position: "absolute" }}
                >
                  <Row className="cols-xxl-5 cols-lg-3 cols-1">
                    <Col>
                      <Button
                        type="button"
                        className="btn-success "
                        onClick={() => tog_list()}
                        id="addnewdevices"
                        disabled={!isAdmin}
                      >
                        Add
                      </Button>

                      <UncontrolledTooltip
                        placement="bottom"
                        target="addnewdevices"
                      >
                        Add SNMP Community
                      </UncontrolledTooltip>
                    </Col>
                    {/* <Col>
                      <Button
                        type="button"
                        className="btn-primary "
                        onClick={() => ReloadSNMPCommunity()}
                        id="reloaddevices"
                      >
                        <IoReloadCircleOutline />
                      </Button>

                      <UncontrolledTooltip
                        placement="bottom"
                        target="reloaddevices"
                      >
                        Refetch SNMP Community List
                      </UncontrolledTooltip>
                    </Col> */}
                  </Row>
                </div>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">Community</th>
                        <th scope="col">Type</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    {getsnmpdatalist != undefined &&
                    getsnmpdatalist.length != 0 ? (
                      <>
                        <tbody>
                          {getsnmpdatalist.map((data, index) => {
                            return (
                              <tr key={index}>
                                <td>{data.community}</td>
                                <td>{data.type}</td>
                                <td>
                                  {isAdmin && (
                                    <div className="d-flex gap-2">
                                      <div className="remove">
                                        <button
                                          className="btn btn-sm btn-danger remove-item-btn"
                                          onClick={() =>
                                            deleteSNMPconfig_com(data.community)
                                          }
                                        >
                                          Delete
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </>
                    ) : (
                      <>
                        <tbody>
                          <tr>
                            <td>No data found.</td>
                          </tr>
                        </tbody>
                      </>
                    )}
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">SNMP Trap Information</h4>
                <div
                  className="col-auto"
                  style={{ right: "10px", position: "absolute" }}
                >
                  <button
                    type="button"
                    className="btn btn-success d-flex align-items-center gap-1"
                    onClick={() => tog_list_snmptrap()}
                    id="addnewdevices"
                  >
                    Add
                  </button>

                  <UncontrolledTooltip
                    placement="bottom"
                    target="addnewdevices"
                  >
                    Add New SNMP Trap
                  </UncontrolledTooltip>
                </div>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">Version</th>
                        <th scope="col">Destination IP</th>
                        <th scope="col">Destination Port</th>
                        <th scope="col">VRF</th>
                        <th scope="col">Community</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    {getsnmptrapdatalist.statusCode != 400 ? (
                      <>
                        <tbody>
                          {getsnmptrapdatalist.map((data, index) => {
                            return (
                              <tr key={index}>
                                <td>{data.version}</td>
                                <td>{data.destIpAddress}</td>
                                <td>{data.destPort}</td>
                                <td>{data.vrf}</td>
                                <td>{data.community}</td>
                                <td>
                                  <div className="d-flex gap-2">
                                    <div className="edit">
                                      <button
                                        className="btn btn-sm btn-success edit-item-btn"
                                        data-bs-toggle="modal"
                                        data-bs-target="#showModal"
                                        onClick={() => {
                                          editSNMPconfig(
                                            data.version,
                                            data.destIpAddress,
                                            data.destPort,
                                            data.vrf,
                                            data.community
                                          );
                                        }}
                                      >
                                        Edit
                                      </button>
                                    </div>
                                    <div className="remove">
                                      <button
                                        className="btn btn-sm btn-danger remove-item-btn"
                                        onClick={() =>
                                          deleteSNMPconfig(data.version)
                                        }
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </>
                    ) : (
                      <>
                        <tbody>
                          <tr>
                            <td>No data found.</td>
                          </tr>
                        </tbody>
                      </>
                    )}
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col> 
        </Row>

        <ToastContainer />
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
            Add SNMP Community
          </ModalHeader>
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              snmpAddData.handleSubmit();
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
                  Community
                </label>
                <input
                  type="text"
                  id="community"
                  className="form-control"
                  onChange={snmpAddData.handleChange}
                  onBlur={snmpAddData.handleBlur}
                  placeholder="Enter community"
                />
              </div>
              <div className="mb-3 mt-3">
                <label htmlFor="phoneNumber" className="form-label">
                  Type
                </label>

                <select
                  className="form-select"
                  type="text"
                  id="type"
                  onChange={snmpAddData.handleChange}
                  onBlur={snmpAddData.handleBlur}
                  required
                >
                  <option value="RW">RW</option>
                  <option value="RO">RO</option>
                </select>
              </div>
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
                  Add
                </button>
                {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
              </div>
            </ModalFooter>
          </form>
        </Modal>
        <Modal
          isOpen={modal_list_snmptrap}
          toggle={() => {
            tog_list_snmptrap();
          }}
          centered
        >
          <ModalHeader
            className="bg-light p-3"
            toggle={() => {
              tog_list_snmptrap();
            }}
          >
            Add SNMP Trap
          </ModalHeader>
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              userAddDatasnmptrap.handleSubmit();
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

              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Version
                </label>
                <input
                  type="text"
                  id="version"
                  className="form-control"
                  onChange={userAddDatasnmptrap.handleChange}
                  onBlur={userAddDatasnmptrap.handleBlur}
                  placeholder="Enter Version"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Destination IP
                </label>
                <input
                  type="text"
                  id="destIpAddress"
                  className="form-control"
                  onChange={userAddDatasnmptrap.handleChange}
                  onBlur={userAddDatasnmptrap.handleBlur}
                  placeholder="Enter Destination IP"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Destination Port
                </label>
                <input
                  type="text"
                  id="destPort"
                  className="form-control"
                  onChange={userAddDatasnmptrap.handleChange}
                  onBlur={userAddDatasnmptrap.handleBlur}
                  placeholder="Enter Destination Port"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="phoneNumber" className="form-label">
                  VRF
                </label>
                <input
                  type="text"
                  id="vrf"
                  className="form-control"
                  onChange={userAddDatasnmptrap.handleChange}
                  onBlur={userAddDatasnmptrap.handleBlur}
                  placeholder="Enter vrf"
                />
              </div>
              <div>
                <label htmlFor="role" className="form-label">
                  Community
                </label>
                <input
                  type="text"
                  id="community"
                  className="form-control"
                  onChange={userAddDatasnmptrap.handleChange}
                  onBlur={userAddDatasnmptrap.handleBlur}
                  placeholder="Enter community"
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setmodal_list_snmptrap(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-success" id="add-btn">
                  Submit
                </button>
                {/*<button type="button" className="btn btn-success" id="edit-btn">Update</button>*/}
              </div>
            </ModalFooter>
          </form>
        </Modal>
        {/* Edit Modal */}
        <Modal
          isOpen={modal_edit_snmptrap}
          toggle={() => {
            tog_edit_snmptrap();
          }}
          centered
        >
          <ModalHeader className="bg-light p-3" toggle={tog_edit_snmptrap}>
            Edit SNMPTrap config
          </ModalHeader>
          <form
            className="tablelist-form"
            onSubmit={(e) => {
              e.preventDefault();
              snmpUpdateData.handleSubmit();
              return false;
            }}
            action="#"
          >
            <ModalBody>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Version
                </label>
                <input
                  type="number"
                  id="version"
                  name="version"
                  defaultValue={editversion}
                  onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}

                  onChange={snmpUpdateData.handleChange}
                  className="form-control"
                  onBlur={snmpUpdateData.handleBlur}
                  placeholder="Enter Version"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Destination Ip Address
                </label>
                <input
                  type="text"
                  id="destIpAddress"
                  name="destIpAddress"
                  defaultValue={editdestIpAddress}
                  onChange={snmpUpdateData.handleChange}
                  className="form-control"
                  onBlur={snmpUpdateData.handleBlur}
                  placeholder="Enter Version"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Destination Port
                </label>
                <input
                  type="text"
                  id="destPort"
                  name="destPort"
                  defaultValue={editdestPort}
                  onChange={snmpUpdateData.handleChange}
                  className="form-control"
                  onBlur={snmpUpdateData.handleBlur}
                  placeholder="Enter Version"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  VRF
                </label>
                <input
                  type="text"
                  id="vrf"
                  name="vrf"
                  defaultValue={editvrf}
                  onChange={snmpUpdateData.handleChange}
                  className="form-control"
                  onBlur={snmpUpdateData.handleBlur}
                  placeholder="Enter Version"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Community
                </label>
                <input
                  type="text"
                  id="community"
                  name="community"
                  defaultValue={editcommunity}
                  onChange={snmpUpdateData.handleChange}
                  className="form-control"
                  onBlur={snmpUpdateData.handleBlur}
                  placeholder="Enter Version"
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setmodal_edit_snmptrap(false)}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-success" id="add-btn">
                  Update
                </button>
              </div>
            </ModalFooter>
          </form>
        </Modal>
      </Container>
    </>
  );
};

export default SNMPCommunity;
