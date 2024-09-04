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
  getMGMTIPData,
  createMGMTIPData,
  deleteMGMTIP,
} from "../../../store/PacketProker/action";
import { Row, Container, Col } from "react-bootstrap";
const MgmtIP = (props) => {
  document.title = "PM-NMS | Add Management IP";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceOsVersion = useParams().osVersion;
  const [modal_list_mgmt, setmodal_list_mgmt] = useState(false);
  const tog_list_mgmt = () => {
    setmodal_list_mgmt(!modal_list_mgmt);
  };
  const { user, success, error } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }));
  const getmgmtip = useSelector(
    (state) => state?.PacketProker_reducer?.getmgmtip
  );
  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }));
  useEffect(() => {
    dispatch(getMGMTIPData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  const mgmtIPAddData = useFormik({
    // enableReinitialize : use this flag when initial values needs to be changed
    enableReinitialize: false,
    initialValues: {
      deviceId: deviceIpAddress,      
      mgmtIpAddress: "",
      mgmtGatewayIp:""
    },
    onSubmit: async (values) => {
      dispatch(createMGMTIPData(values));
      toast.success("Management IP created successfully!");
      dispatch(getMGMTIPData(deviceIpAddress));
      setmodal_list_mgmt(false);
    },
  });

  // Delete SNMP TRAP config
  const deleteMGMTIPconfig = (mgmtIpAddress,mgmtGatewayIp) => {
    dispatch(
      deleteMGMTIP({
        deviceId: deviceIpAddress,
        mgmtIpAddress: mgmtIpAddress,
        mgmtGatewayIp:mgmtGatewayIp
      })
    );
    toast.success("Management IP Deleted Successfully!");
    dispatch(getMGMTIPData(deviceIpAddress));
  };
  const ReloadMGMTIPCommunity = () => {
    dispatch(getMGMTIPData(deviceIpAddress));
  };
  const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
  const sessionUserId = sessionstoragedata?.id;
  const sessionUsername = sessionstoragedata?.username;

  const currentUser = usersDataList.find(
    (user) => user.username === sessionUsername
  );
  const isAdmin = currentUser && currentUser?.roles.includes("ROLE_ADMIN");
  return (
    <>
      <Container fluid className="mt-4">
        <Row>
          <Col lg={12}>
            <Card>
              <CardHeader>
                <h4 className="card-title mb-0">Add Management IP</h4>
                <div
                  className="col-auto"
                  style={{ right: "10px", position: "absolute" }}
                >
                  <Row className="cols-xxl-5 cols-lg-3 cols-1">
                    <Col>
                      <Button
                        type="button"
                        className="btn-success "
                        onClick={() => tog_list_mgmt()}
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
                    <Col>
                      <Button
                        type="button"
                        className="btn-primary "
                        onClick={() => ReloadMGMTIPCommunity()}
                        id="reloaddevices"
                      >
                        <IoReloadCircleOutline />
                      </Button>

                      <UncontrolledTooltip
                        placement="bottom"
                        target="reloaddevices"
                      >
                        Refetch MGMT IP List
                      </UncontrolledTooltip>
                    </Col>
                  </Row>
                </div>
              </CardHeader>
              <CardBody>
                <div className="table-responsive">
                  <Table className="table-striped table-nowrap align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">Management Gateway IP</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    {getmgmtip != undefined ? (
                      <>
                        <tbody>
                          {[getmgmtip].map((data, index) => {
                            return (
                              <tr key={index}>
                                <td>{data.mgmtGatewayIp}</td>
                                <td>
                                  {isAdmin && (
                                    <div className="d-flex gap-2">
                                      <div className="remove">
                                        <button
                                          className="btn btn-sm btn-danger remove-item-btn"
                                          onClick={() =>
                                            deleteMGMTIPconfig(data.mgmtGatewayIp)
                                          }
                                        >
                                          Update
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
        </Row>

        <ToastContainer />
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
      </Container>
    </>
  );
};

export default MgmtIP;
