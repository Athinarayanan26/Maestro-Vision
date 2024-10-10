import React, { useState, useEffect, useCallback, useMemo } from "react";
import Modal from "react-bootstrap/Modal";
import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import { useParams } from "react-router-dom";
import { createCustumField, getOidList } from "../../store/actions";
import { getOpticalMonitorData } from "../../store/OpticalManagement/action";
import { isEmpty } from "lodash";
import { Form, Spinner } from "react-bootstrap";

const DynamicGraph = () => {
  const dispatch = useDispatch();
  const deviceIdforform = useParams().id;
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [formValues, setFormValues] = useState({ name: "", oid: "" });
  const [oidError, setOidError] = useState("");

  const { createCustumFieldLoading, user, usersDataList } = useSelector((state) => ({
    createCustumFieldLoading: state.DevicesListData.createCustumFieldLoading,
    user: state.Profile.user,
    usersDataList: state.Users.usersDataList,
  }));

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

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

  const isSubmitDisabled = useMemo(() => {
    return !(formValues?.name !== "" && formValues?.oid !== "" && oidError === "");
  }, [formValues, oidError]);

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
    if (formValues.name.trim() !== "" && formValues.oid.trim() !== "" && oidError === "") {
      try {
        await dispatch(createCustumField(Payload));
        dispatch(getOpticalMonitorData(deviceIdforform, null));
        await dispatch(getOidList(deviceIdforform));
        setFormValues({ name: "", oid: "" });
      } catch (error) {
        console.error('Error creating custom field:', error);
      }
    }
  }, [dispatch, formValues, oidError, Payload, deviceIdforform]);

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
          variant="primary"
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

        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <div className="row align-items-center">
              <div className="col-5">
                <div className="row">
                  <div className="col-12 mt-3">
                    <label className="form-label fw-bold">
                      <h4>Device ID:</h4>
                    </label>
                  </div>
                  <div className="col-12 mt-3">
                    <label className="form-label fw-bold">
                      <h4>Name*:</h4>
                    </label>
                  </div>
                  <div className="col-12 mt-3">
                    <label className="form-label fw-bold">
                      <h4>OID*:</h4>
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
                    <input
                      className="form-control"
                      type="text"
                      name="name"
                      value={formValues.name}
                      onChange={handleInputChange}
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                    />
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
