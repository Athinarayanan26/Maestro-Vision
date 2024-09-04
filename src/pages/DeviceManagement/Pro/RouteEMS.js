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
  createROUTEIPData,
  deleteROUTEIP,
  getROUTEIPData,
} from "../../../store/PacketProker/action";
import { Row, Container, Col } from "react-bootstrap";
const RouteEMS = (props) => {
  document.title = "PM-NMS | Route Management";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceOsVersion = useParams().osVersion;
  const [modal_list_route, setmodal_list_route] = useState(false);
  const tog_list_route = () => {
    setmodal_list_route(!modal_list_route);
  };
  const { user, success, error } = useSelector((state) => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error,
  }));
  const getrouteip = useSelector(
    (state) => state?.PacketProker_reducer?.getrouteip
  );
  const { usersDataList } = useSelector((state) => ({
    usersDataList: state.Users.usersDataList,
  }));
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
                <h4 className="card-title mb-0">Route IP</h4>
                <div
                  className="col-auto"
                  style={{ right: "10px", position: "absolute" }}
                >
                  <Row className="cols-xxl-5 cols-lg-3 cols-1">
                    <Col>
                      <Button
                        type="button"
                        className="btn-success "
                        onClick={() => tog_list_route()}
                        id="addnewdevices"
                        disabled={!isAdmin}
                      >
                        Add
                      </Button>

                      <UncontrolledTooltip
                        placement="bottom"
                        target="addnewdevices"
                      >
                        Add Route IP
                      </UncontrolledTooltip>
                    </Col>
                    <Col>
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
                        Refetch Route IP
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
                        <th scope="col">Route IP </th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    {getrouteip != undefined &&
                    getrouteip.length != 0 ? (
                      <>
                        <tbody>
                          {getrouteip.map((data, index) => {
                            return (
                              <tr key={index}>
                                <td>{data.routeIpAddress}</td>
                                <td>
                                  {isAdmin && (
                                    <div className="d-flex gap-2">
                                      <div className="remove">
                                        <button
                                          className="btn btn-sm btn-danger remove-item-btn"
                                          onClick={() =>
                                            deleteRouteHandler(data.routeIpAddress)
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
        </Row>

        <ToastContainer />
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
      </Container>
    </>
  );
};

export default RouteEMS;
