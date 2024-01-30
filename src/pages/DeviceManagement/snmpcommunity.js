import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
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
  Button
} from "reactstrap";

import {
  getSNMPCOMMData,
  createSNMPCOMMData,
  deleteSNMPCOMM,
} from "../../store/PacketProker/action";
import { Row, Container, Col } from "react-bootstrap";
const SNMPCommunity = (props) => {
  document.title = "DPB-EMS | SNMP Community";
  const dispatch = useDispatch();
  const deviceIpAddress = useParams().id;
  const deviceOsVersion = useParams().osVersion;
  const [modal_list, setmodal_list] = useState(false);
  const tog_list = () => {
    setmodal_list(!modal_list);
  };
  const [modal_edit, setmodal_edit] = useState(false);
  const tog_edit = () => {
    setmodal_edit(!modal_edit);
  };
  // version, destIpAddress, destPort, vrf, community
  const [editversion, setEditversion] = useState("");
  const [editdestIpAddress, setEditdestIpAddress] = useState("");
  const [editdestPort, setEditdestPort] = useState("");
  const [editvrf, setEditvrf] = useState("");
  const [editcommunity, setEditcommunity] = useState("");

  const editUserData = { username: "", email: ",", phoneNumber: "" };
  const getsnmpdatalist = useSelector(
    (state) => state?.PacketProker_reducer?.getsnmpcomm
  );
  const createsnmpcommloading = useSelector(
    (state) => state?.PacketProker_reducer?.createsnmpcommloading
  );

  const deletesnmpdatalist = useSelector(
    (state) => state?.PacketProker_reducer?.deletesnmptrap
  );
  useEffect(() => {
    dispatch(getSNMPCOMMData(deviceIpAddress));
  }, [dispatch, deviceIpAddress]);

  const userAddData = useFormik({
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
  const deleteSNMPconfig = (community) => {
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
                    </Col>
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
                                  <div className="d-flex gap-2">
                                    {/* <div className="edit">
                                      <button
                                        className="btn btn-sm btn-success edit-item-btn"
                                        data-bs-toggle="modal"
                                        data-bs-target="#showModal"
                                        onClick={() => {
                                          editSNMPconfig(
                                            data.community,
                                            data.type
                                          );
                                        }}
                                      >
                                        Edit
                                      </button>
                                    </div> */}
                                    <div className="remove">
                                      <button
                                        className="btn btn-sm btn-danger remove-item-btn"
                                        onClick={() =>
                                          deleteSNMPconfig(data.community)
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
              userAddData.handleSubmit();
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
                  onChange={userAddData.handleChange}
                  onBlur={userAddData.handleBlur}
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
                  onChange={userAddData.handleChange}
                  onBlur={userAddData.handleBlur}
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
        {/* Edit Modal */}
      </Container>
    </>
  );
};

export default SNMPCommunity;
