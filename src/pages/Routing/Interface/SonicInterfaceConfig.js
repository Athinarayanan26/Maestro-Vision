/**
@Description      : This file contain Sonic config form 
**/
import { FecMode } from "./interfaceCommonConfigData";
import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import { Formik, Field } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { updateInterfaceConfigData } from "../../../store/Interfaces/action";
import { getInterfaceData } from "../../../store/Interfaces/action";
import { isEmpty } from "lodash";
import {
  portSpeedOptions
} from "./interfaceCommonConfigData";
function SonicInterfaceConfig(props) {

  const dispatch = useDispatch();

  const interfaceConfigDataSet = useSelector(
    (state) => state.Interface_reducer?.interfaceConfigData
  );

  const closeModal = () => {
    setInitialFormValues({});
    setInterfaceRequestBody({});
    props.setShowModal(false);
  }; const [initialFormValues, setInitialFormValues] = useState({});
  const [interfaceRequestBody, setInterfaceRequestBody] = useState({});
  const { user, success, error } = useSelector(state => ({
    user: state.Profile.user,
    success: state.Profile.success,
    error: state.Profile.error
  }));
  useEffect(() => {
    if (props.goldstonemodalProps) {
      setInitialFormValues({
        adminStatus: props.goldstonemodalProps?.adminStatus,
        mtu: props.goldstonemodalProps?.mtu,
        speed: props.goldstonemodalProps?.speed,
        lagValue: props.goldstonemodalProps?.lagValue,
        breakoutMode: props.goldstonemodalProps?.breakoutMode,
        sourcePortLabel: props.goldstonemodalProps?.sourcePortLabel
      });
      setInterfaceRequestBody({
        deviceId: props?.deviceID,
        name: props.goldstonemodalProps?.name,
      });
    }
  }, [props.goldstonemodalProps]);
  useEffect(() => {
    if (sessionStorage.getItem("authUser")) {
      const obj = JSON.parse(sessionStorage.getItem("authUser"));

      if (!isEmpty(user)) {
        obj.data.username = user.username;
        sessionStorage.removeItem("authUser");
        sessionStorage.setItem("authUser", JSON.stringify(obj));
      }

    }
  }, [user]);

  const interfacespeedlabel = props?.goldstonemodalProps?.speed
  const interfacespeedvalue = props?.goldstonemodalProps?.speed;

  if (interfacespeedvalue) {
    const numericalValue = parseFloat(interfacespeedvalue);

  } const sonicspeedOptions = [

    { valu: interfacespeedvalue, label: interfacespeedlabel },
    { value: "SPEED_UNKNOWN", label: "Unknown" },
    { value: "10", label: "10 Gbps" },
    { value: "100", label: "100 Gbps" },
    { value: "1000", label: "1000 Gbps" },
    { value: "2500", label: "2500 Gbps" },
    { value: "5000", label: "5000 Gbps" },
    { value: "10000", label: "10000 Gbps" },
  ];
  const breakoutvalue = props?.goldstonemodalProps?.breakoutMode || "Port Breakout";
  const portSpeedOptions = [
    { value: breakoutvalue, label: breakoutvalue },
    { value: "2X50G", label: "2x50G" },
    { value: "2X20G", label: "2x20G" },
    { value: "4X25G", label: "4x25G" },
    { value: "4X10G", label: "4x10G" },
  ];
  const { usersDataList } = useSelector((state) => ({
    usersDataList: state?.Users?.usersDataList,
  }));
  const sessionstoragedata = JSON.parse(sessionStorage?.getItem("authUser"));
  const sessionUserId = sessionstoragedata?.id
  const sessionUsername = sessionstoragedata?.username

  const currentUser = usersDataList?.find((user) => user?.username === sessionUsername);

  const isAdmin = currentUser && currentUser?.roles?.includes("ROLE_ADMIN");
  const [piurequestBody, setPiuRequestBody] = useState({
    deviceId: "",
    name: " ",
    adminStatus: false,
    berPeriod: "",
    ch1Frequency: "",
    netifyLoopbackType: "",
    modulationFormat: "",
    outputPower: "",
    prbsType: "",
    pulseShaping: false,
    txDisable: false,
    txLaserFrequency: "",
    isInterface: false,

    hostIfRequestList: [
      {
        signalRate: "",
        fecType: "",
        loopBack: "",
      },
      {
        signalRate: "",
        fecType: "",
        loopBack: "",
      },
    ],
  });

  useEffect(() => {
    if (props) {
      setInterfaceRequestBody((prevState) => {
        const newRequestBody = {
          deviceId: props?.deviceID,
          name: props?.goldstonemodalProps?.name,
        };

        if (props?.goldstonemodalProps) {
          if (props.goldstonemodalProps?.adminStatus !== undefined &&
            props.goldstonemodalProps?.adminStatus !== prevState?.adminStatus) {
            newRequestBody.adminStatus = props.goldstonemodalProps?.adminStatus;
          }
          if (props.goldstonemodalProps?.mtu !== undefined &&
            props.goldstonemodalProps?.mtu !== prevState?.mtu) {
            newRequestBody.mtu = props.goldstonemodalProps?.mtu;
          }
          // if (props.goldstonemodalProps.fec !== undefined &&
          //   props.goldstonemodalProps.fec !== prevState.fec) {
          //   newRequestBody.fec = props.goldstonemodalProps.fec;
          // }
          // if (props.goldstonemodalProps.interfaceType !== undefined &&
          //   props.goldstonemodalProps.interfaceType !== prevState.interfaceType) {
          //   newRequestBody.interfaceType = props.goldstonemodalProps.interfaceType;
          // }
          if (props.goldstonemodalProps?.speed !== undefined &&
            props.goldstonemodalProps?.speed !== prevState?.speed) {
            newRequestBody.speed = props.goldstonemodalProps?.speed;
          }
          // if (props.goldstonemodalProps.description !== undefined &&
          //   props.goldstonemodalProps.description !== prevState.description) {
          //   newRequestBody.description = props.goldstonemodalProps.description;
          // }
          if (props.goldstonemodalProps?.lagValue !== undefined &&
            props.goldstonemodalProps?.lagValue !== prevState?.lagValue) {
            newRequestBody.lagValue = props.goldstonemodalProps?.lagValue;
          }
          if (props.goldstonemodalProps?.breakoutMode !== undefined &&
            props.goldstonemodalProps?.breakoutMode !== prevState?.breakoutMode) {
            newRequestBody.breakoutMode = props.goldstonemodalProps?.breakoutMode;
          }
          if (props.goldstonemodalProps?.sourcePortLabel !== undefined &&
            props.goldstonemodalProps?.sourcePortLabel !== prevState?.sourcePortLabel) {
            newRequestBody.sourcePortLabel = props.goldstonemodalProps?.sourcePortLabel;
          }
        }

        return newRequestBody;
      });




      setPiuRequestBody((prevState) => ({
        ...prevState,
        deviceId: props?.deviceID || "",
        name: props?.goldstonemodalProps?.name || "",
        adminStatus: props?.goldstonemodalProps?.adminStatus || false,
        berPeriod: props?.goldstonemodalProps?.berPeriod || "",
        ch1Frequency: props?.goldstonemodalProps?.ch1Frequency || "",
        netifyLoopbackType:
          props?.goldstonemodalProps?.netifyLoopbackType || "",
        modulationFormat: props?.goldstonemodalProps?.modulationFormat || "",
        outputPower: props?.goldstonemodalProps?.outputPower || "",
        prbsType: props?.goldstonemodalProps?.prbsType || "",
        txLaserFrequency: props?.goldstonemodalProps?.txLaserFrequency || "",
        pulseShaping: props?.goldstonemodalProps?.pulseShaping || false,
        txDisable: props?.goldstonemodalProps?.txDisable || false,
        hostIfRequestList: [
          {
            signalRate:
              props.goldstonemodalProps?.hostIf?.[0]?.state?.["signal-rate"] ||
              "",
            fecType:
              props.goldstonemodalProps?.hostIf?.[0]?.state?.["fec-type"] || "",
            loopBack:
              props.goldstonemodalProps?.hostIf?.[0]?.state?.[
              "loopback-type"
              ] || "",
          },
          {
            signalRate:
              props.goldstonemodalProps?.hostIf?.[1]?.state?.["signal-rate"] ||
              "",
            fecType:
              props.goldstonemodalProps?.hostIf?.[1]?.state?.["fec-type"] || "",
            loopBack:
              props.goldstonemodalProps?.hostIf?.[1]?.state?.[
              "loopback-type"
              ] || "",
          },
        ],
      }));
    }
  }, [interfaceConfigDataSet, props?.goldstonemodalProps]);
  const handleFieldChange = (fieldName, fieldValue) => {
    setInterfaceRequestBody((prevRequestBody) => ({
      ...prevRequestBody,
      [fieldName]: fieldValue,
    }));
  };


  const handleSubmit = (event) => {
    const updatedFields = {
      deviceId: props?.deviceID,
      name: props.goldstonemodalProps?.name,
    };

    if (interfaceRequestBody?.adminStatus !== initialFormValues?.adminStatus) {
      updatedFields.adminStatus = interfaceRequestBody?.adminStatus;
    }
    if (interfaceRequestBody?.mtu !== initialFormValues?.mtu) {
      updatedFields.mtu = interfaceRequestBody?.mtu;
    }
    if (interfaceRequestBody?.speed !== initialFormValues?.speed) {
      updatedFields.speed = interfaceRequestBody?.speed;
    }
    if (interfaceRequestBody?.lagValue !== initialFormValues?.lagValue) {
      updatedFields.lagValue = interfaceRequestBody?.lagValue;
    }
    if (interfaceRequestBody?.mode !== initialFormValues?.mode) {
      updatedFields.mode = interfaceRequestBody?.mode;
    }
    if (interfaceRequestBody?.sourcePortLabel !== initialFormValues?.sourcePortLabel) {
      updatedFields.sourcePortLabel = interfaceRequestBody?.sourcePortLabel;
    }
    Object.keys(updatedFields).forEach((key) => {
      if (updatedFields[key] === undefined || updatedFields[key] === "" || updatedFields[key] === null) {
        delete updatedFields[key];
      }
    });
    if (props?.goldstonemodalProps?.name.startsWith("piu")) {
      dispatch(updateInterfaceConfigData(piurequestBody));
    } else {
      dispatch(updateInterfaceConfigData(updatedFields));
    }
    setTimeout(() => {
      dispatch(getInterfaceData(props?.deviceID));
    }, 3000);
    closeModal();
  };

  return (
    <>
      {isAdmin && (
        <Modal
          show={props.showModal}
          onHide={closeModal}
          dialogClassName="modal-90w"
          size="xl"
          fullscreen="true"
        >
          <Modal.Header closeButton>
            <Modal.Title>Sonic Device Configuration</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <label className="form-label fw-bold badge fs-4 bg-info">
              <span>{props.goldstonemodalProps?.name}</span>
            </label>{" "}
            <Modal.Body>
              <Formik
                initialValues={initialFormValues}
                onSubmit={handleSubmit}
              >
                {({ }) => (
                  <Form>
                    <Row className="d-flex justify-content-between">
                      <Col>
                        <div className="mb-3">
                          <label
                            htmlFor="adminStatus"
                            className="form-label fw-bold"
                          >
                            Admin Status:
                          </label>
                          <div className="form-check form-switch">
                            <Field
                              type="checkbox"
                              className="form-check-input"
                              id="adminStatus"
                              name="adminStatus"
                              checked={interfaceRequestBody?.adminStatus}
                              onChange={(e) => {
                                handleFieldChange("adminStatus", e.target.value);
                              }}
                            />
                          </div>
                        </div>
                      </Col>
                      <Col>
                        <div className="mb-3">
                          <label htmlFor="mtu" className="form-label">
                            MTU:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="mtu"
                            name="mtu"
                            placeholder="MTU"
                            value={interfaceRequestBody?.mtu}
                            onChange={(e) => {
                              handleFieldChange("mtu", e.target.value);
                            }}
                          />
                        </div>
                      </Col>
                      <Col>
                        <div className="mb-3">
                          <label htmlFor="speed" className="form-label">
                            Speed:
                          </label>
                          <Field
                            as="select"
                            className="form-select"
                            id="speed"
                            name="speed"
                            value={interfaceRequestBody?.speed}
                            onChange={(e) => {
                              const selectedSpeed = e.target.value;
                              handleFieldChange("speed", selectedSpeed);
                            }}
                          >
                            {sonicspeedOptions?.map((option) => (
                              <option key={option?.value} value={option?.value}>
                                {option?.label?.replace("SPEED_", "")}
                              </option>
                            ))}
                          </Field>
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col>
                        <div className="mb-3">
                          <label htmlFor="fecMode" className="form-label">
                            FEC:
                          </label>
                          <Field
                            disabled
                            as="select"
                            className="form-select"
                            id="fec"
                            name="fec"
                            placeholder="FEC (in capital)"
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                fec: e.target.value,
                              });
                            }}
                          >
                            {FecMode.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </Field>
                        </div>
                      </Col>
                      <Col>
                        <div className="">
                          <label htmlFor="ipAdress" className="form-label">
                            IP V4Address:
                          </label>
                          <Field
                            disabled
                            type="text"
                            className="form-control"
                            id="ipAdress"
                            name="ipAddress"
                            placeholder="IP v4Address"
                            value={interfaceRequestBody?.ipv4Address}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                ipv4Address: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                      <Col>
                        <div className="">
                          <label htmlFor="ipV6Address" className="form-label">
                            IPV6 Address:
                          </label>
                          <Field
                            disabled
                            type="text"
                            className="form-control"
                            id="ipV6Address"
                            name="ipV6Address"
                            placeholder="IPV6 Adress"
                            value={interfaceRequestBody?.ipV6Address}
                            onChange={(e) => {
                              setInterfaceRequestBody({
                                ...interfaceRequestBody,
                                ipV6Address: e.target.value,
                              });
                            }}
                          />
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <div className="col">
                        <label htmlFor="lagId" className="form-label">
                          LAG ID
                        </label>
                        <Field
                          as="input"
                          type="number"
                          className="form-control"
                          id="lagId"
                          name="lagId"
                          placeholder="Lag ID"
                          value={interfaceRequestBody?.lagValue}
                          onChange={(e) => {
                            const inputValue = parseInt(e.target.value);
                            if (inputValue >= 1 && inputValue <= 16) {
                              handleFieldChange("lagValue", e.target.value);
                            } else {
                              handleFieldChange("lagValue", ""); // Set lagValue to an empty string
                              e.target.value = "";
                            }
                          }}
                        />
                        <p className="text-muted">
                          Please enter a value between 1 and 16.
                        </p>
                      </div>

                      <div className="col">
                        <label htmlFor="description" className="form-label">
                          Description:
                        </label>
                        <Field
                          disabled
                          as="textarea"
                          className="form-control"
                          id="description"
                          name="description"
                          placeholder="Description"
                          value={interfaceRequestBody?.description}
                          style={{ height: "40px" }} // Set the desired height here
                          onChange={(e) => {
                            setInterfaceRequestBody({
                              ...interfaceRequestBody,
                              description: e.target.value,
                            });
                          }}
                        />
                      </div>
                    </Row>
                    <Row>
                      <Col >
                        <div className="mb-3">
                          <label htmlFor="portbreakout" className="form-label">
                            Port breakout:
                          </label>
                          <Field
                            as="select"
                            className="form-select"
                            id="PortBreakout"
                            name="Port Breakout"
                            value={interfaceRequestBody?.breakoutMode}
                            onChange={(e) => {
                              const selectedBreakoutMode = e.target.value;
                              // Update both breakoutMode in UI and mode in the request body
                              setInterfaceRequestBody(prevRequestBody => ({
                                ...prevRequestBody,
                                breakoutMode: selectedBreakoutMode,
                                mode: selectedBreakoutMode, // Set mode to selectedBreakoutMode
                              }));
                            }}
                            disabled={!interfaceRequestBody?.breakoutMode}
                          >
                            {portSpeedOptions?.map((option) => (
                              <option key={option?.value} value={option?.value}>
                                {option?.label?.replace("SPEED_", "")}
                              </option>
                            ))}
                          </Field>

                        </div>
                      </Col>
                      <Col>
                        <div className="mb-3">
                          <label htmlFor="sourceportlabel" className="form-label">
                            Source Port Label:
                          </label>
                          <Field
                            type="text"
                            className="form-control"
                            id="sourceportlabel"
                            name="sourceportlabel"
                            placeholder="Source Port Label"
                            value={interfaceRequestBody?.sourcePortLabel}
                            onChange={(e) => {
                              handleFieldChange("sourcePortLabel", e.target.value);
                            }}
                          />
                        </div>
                      </Col>
                    </Row>

                  </Form>
                )}
              </Formik>
            </Modal.Body>
          </Modal.Body>
          <Modal.Footer>
            <button type="button" class="btn btn-light" onClick={closeModal}>
              Cancel
            </button>
            <button type="button" class="btn btn-success" onClick={handleSubmit}>
              Save
            </button>
          </Modal.Footer>
        </Modal >
      )
      }
    </>
  );
}

export default SonicInterfaceConfig;
