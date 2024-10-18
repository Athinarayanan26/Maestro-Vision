import React, { useState, useEffect, useCallback, useMemo } from "react";
import Modal from "react-bootstrap/Modal";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import { useParams } from "react-router-dom";
import { createCustumField, getOidList } from "../../store/DevicesList/action";
import { getOpticalMonitorData } from "../../store/OpticalManagement/action";
import { isEmpty } from "lodash";
import { Form, Spinner } from "react-bootstrap";
import Loadersm from '../../Components/Common/Loadersm'

const DynamicGraph = () => {
  const dispatch = useDispatch();
  const deviceIdforform = useParams().id;
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [formValues, setFormValues] = useState({ name: "", oid: "" });
  const [oidError, setOidError] = useState("");
  const [nameError, setNameError] = useState("");

  const { createCustumFieldLoading, OidList, user, usersDataList } = useSelector((state) => ({
    createCustumFieldLoading: state.DevicesListData.createCustumFieldLoading,
    OidList: state.DevicesListData.OidList,
    user: state.Profile.user,
    usersDataList: state.Users.usersDataList,
  }));
  useEffect(() => {
    dispatch(getOidList(deviceIdforform));
  }, [dispatch])
 
  useEffect(() => {
    if (!createCustumFieldLoading) {
      dispatch(getOidList(deviceIdforform));
    }
  }, [!createCustumFieldLoading])

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
    if (name === "name") {
      validateName(value);
    }
    if (name === "oid") {
      validateOid(value);
    }
  }, []);

  const validateOid = useCallback((value) => {
    const oidRegex = /^(?!\.)[0-9.]+$/;
    const consecutiveDotsRegex = /\.\./;
    if (!oidRegex.test(value) || consecutiveDotsRegex.test(value)) {
      setOidError("OID should contain only numbers and dots");
    } else {
      setOidError("");
    }
  }, []);

  const validateName = useCallback((value) => {
    if (value === '') {
      setNameError("Name should not be empty");
    } else if (OidList && OidList.customOidFieldList && OidList.customOidFieldList.some(item => item.name === value)) {
      setNameError("This name already exists");
    } else {
      setNameError("");
    }
  }, [OidList]);

  const isSubmitDisabled = useMemo(() => {
    return !(formValues?.name !== "" && formValues?.oid !== "" && oidError === "" && nameError === "");
  }, [formValues, oidError, nameError]);

  const Payload = useMemo(() => ({
    deviceId: deviceIdforform,
    name: formValues.name,
    oid: formValues.oid,
  }), [deviceIdforform, formValues]);

  useEffect(() => {
    dispatch(getOidList(deviceIdforform));
  }, [dispatch, deviceIdforform]);


  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (formValues.name.trim() !== "" && formValues.oid.trim() !== "" && oidError === "" && nameError === "") {
      try {
        await dispatch(createCustumField(Payload));
        dispatch(getOpticalMonitorData(deviceIdforform, null));
        await dispatch(getOidList(deviceIdforform));
        setFormValues({ name: "", oid: "" });
      } catch (error) {
        console.error('Error creating custom field:', error);
      }
    }
  }, [dispatch, formValues, oidError, nameError, Payload, deviceIdforform]);

  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));
      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }
    }
  }, [user]);

  const sessionstoragedata = useMemo(() => JSON.parse(sessionStorage.getItem("authUser")), []);
  const sessionUsername = sessionstoragedata.username;

  const currentUser = useMemo(() => usersDataList.find(
    (user) => user.username === sessionUsername
  ), [usersDataList, sessionUsername]);

  const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

  return (
    <>
      {isAdmin && (
        <Button
          className="btn btn-primary btn-sm"
          style={{ position: 'absolute', right: '10px' }}
          onClick={() => setModalIsOpen(true)}
        >
          Add OID
        </Button>
      )}
      <Modal show={modalIsOpen} onHide={() => setModalIsOpen(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Create Graph FieldList
            {createCustumFieldLoading && (
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
                className="ms-2"
              />
            )}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body> {createCustumFieldLoading ? <Loadersm /> : ""}
          <form onSubmit={handleSubmit}>
            <div className="row align-items-center">
              <div className="col-5">
                <div className="row">
                  <div className="col-12 mt-3">
                    <label className="form-label fw-bold">
                      <h5>Device ID:</h5>
                    </label>
                  </div>
                  <div className="col-12 mt-3">
                    <label className="form-label fw-bold">
                      <h5>Name*:</h5>
                    </label>
                  </div>
                  <div className="col-12 mt-3">
                    <label className="form-label fw-bold">
                      <h5>OID*:</h5>
                    </label>
                  </div>
                </div>
              </div>
              <div className="col-7">
                <div className="row">
                  <div className="col-12">
                    <input
                      className="form-control"
                      disabled
                      type="text"
                      value={deviceIdforform}
                    />
                  </div>
                  <div className="col-12 mt-2">
                    <Form.Control
                      className="form-control"
                      type="text"
                      name="name"
                      value={formValues.name}
                      onChange={handleInputChange}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      isInvalid={!!nameError}
                      feedback={nameError}
                    />
                    <Form.Control.Feedback type="invalid">
                      {nameError}
                    </Form.Control.Feedback>
                  </div>
                  <div className="col-12 mt-2">
                    <Form.Control
                      type="text"
                      name="oid"
                      value={formValues.oid}
                      onChange={handleInputChange}
                      isInvalid={!!oidError}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
                    <Form.Control.Feedback type="invalid">
                      {oidError}
                    </Form.Control.Feedback>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mt-3 justify-content-center">
              <Button
                variant="primary"
                type="submit"
                disabled={isSubmitDisabled || createCustumFieldLoading}
                onClick={handleSubmit}
              >
                {createCustumFieldLoading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>

    </>
  );
};

export default React.memo(DynamicGraph);
