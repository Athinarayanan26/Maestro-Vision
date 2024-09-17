import React, { useState, useEffect, useMemo , useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";
import { Form, Row, Col, FloatingLabel, Table, Button } from "react-bootstrap";
import { Formik, Field } from "formik";
import { setRuleData } from "../../../../../../store/actions";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from "react-toastify";
import * as Yup from "yup";

function RuleConfig( ) {
  const { EditMap, editRuleData, deviceId, isAdmin } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [isRuleUpdated, setIsRuleUpdated] = useState(false);
  const [brokerRequestBody, setBrokerRequestBody] = useState({
    deviceId: deviceId,
    mapId: EditMap?.mapId,
    ruleId: editRuleData?.ruleId,
    isUpdate: false,
    action: "permit",
    stats: "disabled",
  });


  const isMatchAll = brokerRequestBody?.isMatchAll || false;

  useEffect(() => {
    if (editRuleData === undefined) {
      setBrokerRequestBody((prevState) => ({
        ...prevState,
        ruleId: "",
        action: "",
        stats: "",
        srcmac: "",
        destmac: "",
        ethertype: "",
        ipdst: "",
        ipsrc: "",
        srcipv6: "",
        smask: "",
        dstipv6: "",
        dmask: "",
        ttl: "",
        src_l4port: "",
        dst_l4port: "",
        protocol: "",
        innervlan: "",
        outervlan: "",
        isMatchAll: false,
      }));
    }
  }, [editRuleData === undefined]);

  useEffect(() => {
    if (isMatchAll) {
      setBrokerRequestBody((prevState) => ({
        ...prevState,
        ruleId: brokerRequestBody?.ruleId || "",
        action: editRuleData?.action || "permit",
        stats: editRuleData?.stats || "enabled",
        srcmac: "",
        destmac: "",
        ethertype: "",
        ipdst: "",
        ipsrc: "",
        srcipv6: "",
        smask: "",
        dstipv6: "",
        dmask: "",
        ttl: "",
        src_l4port: "",
        dst_l4port: "",
        protocol: "",
        innervlan: "",
        outervlan: "",
        isUpdate:
          editRuleData?.ruleId === undefined ||
            editRuleData?.ruleId !== brokerRequestBody?.ruleId
            ? false
            : true,
      }));
    }
  }, [isMatchAll]);

  useEffect(() => {
    if (editRuleData) {
      setBrokerRequestBody((prevState) => ({
        ...prevState,
        ruleId: editRuleData?.ruleId,
        action: editRuleData?.action,
        stats: editRuleData?.stats,
        srcmac: editRuleData?.srcmac,
        destmac: editRuleData?.destmac,
        ethertype: editRuleData?.ethertype,
        ipdst: editRuleData?.ipdst,
        ipsrc: editRuleData?.ipsrc,
        srcipv6: editRuleData?.srcipv6,
        smask: editRuleData?.smask,
        dstipv6: editRuleData?.dstipv6,
        dmask: editRuleData?.dmask,
        ttl: editRuleData?.ttl,
        src_l4port: editRuleData?.src_l4port,
        dst_l4port: editRuleData?.dst_l4port,
        protocol: editRuleData?.protocol,
        innervlan: editRuleData?.innervlan,
        outervlan: editRuleData?.outervlan,
        isMatchAll: editRuleData?.match_all,
        isUpdate: editRuleData?.ruleId ? true : false,
      }));
    }

    setIsRuleUpdated(Boolean(editRuleData?.ruleId));
  }, [editRuleData]);

  const validationSchema = useMemo(() => (Yup.object().shape({
    ruleId: Yup.string().required("Rule ID is required."),
    action: Yup.string().required("Action is required."),
    stats: Yup.string().required("Stats is required."),
    srcmac: Yup.string().matches(
      /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/,
      'Please enter a valid Src MAC address in the format "AA:BB:CC:DD:EE:FF".'
    ),
    destmac: Yup.string().matches(
      /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/,
      'Please enter a valid dest MAC address in the format "AA:BB:CC:DD:EE:FF".'
    ),
    ethertype: Yup.string().matches(
      /^0x[0-9a-fA-F]+$/,
      'Please enter a valid Ethertype in the format "0x0A00".'
    ),
    innervlan: Yup.number()
      .min(0, "Inner VLAN number must be greater than or equal to 0.")
      .max(4096, "Inner VLAN number must be less than or equal to 4096."),
    outervlan: Yup.number()
      .min(0, "Outer VLAN number must be greater than or equal to 0.")
      .max(4096, "Outer VLAN number must be less than or equal to 4096."),
    srcipv6: Yup.string().matches(
      /:/,
      "Please enter a valid src IPv6 address in the correct format."
    ),
    smask: Yup.string().matches(/:/, "Please enter a valid smask value."),
    dstipv6: Yup.string().matches(
      /:/,
      "Please enter a valid IPv6 address in the incorrect format."
    ),
    dmask: Yup.string().matches(/:/, "Please enter a valid dmask value."),
  })), []);

  // Function to check if Rule ID exists in getRule_red array
  const isRuleIdAlreadyExists = useCallback((ruleId, getRuleRedArray) => {
    return getRuleRedArray.includes(ruleId);
  }, []);
  const getRule_red = useSelector((state) =>
    state?.PacketProker_reducer?.getRule_red?.map((Rule) => Rule.ruleId) || [],
    (prev, next) => JSON.stringify(prev) === JSON.stringify(next)
  );
  const RuleIdValidation = brokerRequestBody?.ruleId;
  const isRuleIdValid = getRule_red.includes(RuleIdValidation);
  const removeEmptyFields = useMemo(() => {
    return (obj) => {
      const cleanedObj = {
        isUpdate: false,
        isMatchAll: editRuleData?.match_all === true ? isMatchAll : false,
      };
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key]) {
          cleanedObj[key] = obj[key];
        }
      }
      return cleanedObj;
    };
  }, [editRuleData?.match_all, isMatchAll]);
  const handleSubmit = useCallback(async (event) => {
    const mandatoryFields = ["ruleId", "action", "stats"];
    const missingFields = mandatoryFields.filter(
      (field) => !brokerRequestBody[field]
    );

    if (missingFields.length > 0) {
      const missingFieldsString = missingFields.join(", ");
      toast.error(
        `Mandatory fields ${missingFieldsString} are missing or have invalid values.`
      );
      return;
    }

    if (isRuleIdValid) {
      toast.error("Given Rule ID Already Exits.");
      return;
    }

    const srcmacRegex = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;
    if (
      brokerRequestBody.srcmac &&
      !srcmacRegex.test(brokerRequestBody.srcmac)
    ) {
      toast.error(
        "Please enter a valid Src MAC address in the format 'AA:BB:CC:DD:EE:FF'."
      );
      return;
    }

    const destmacRegex = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;
    if (
      brokerRequestBody.destmac &&
      !destmacRegex.test(brokerRequestBody.destmac)
    ) {
      toast.error(
        "Please enter a valid dest MAC address in the format 'AA:BB:CC:DD:EE:FF'."
      );
      return;
    }
    // Validate ethertype field
    const ethertypeRegex = /^0x[0-9a-fA-F]+$/;
    if (
      brokerRequestBody.ethertype &&
      !ethertypeRegex.test(brokerRequestBody.ethertype)
    ) {
      toast.error("Please enter a valid Ethertype in the format '0x0A00'.");
      return;
    }

    // Validate innervlan field
    const innervlan = brokerRequestBody.innervlan;
    if (
      innervlan &&
      (!/^\d+$/.test(innervlan) || +innervlan < 0 || +innervlan > 4096)
    ) {
      toast.error("Please enter a valid Inner VLAN number between 0 and 4096.");
      return;
    }

    const outervlan = brokerRequestBody.outervlan;
    if (
      outervlan &&
      (!/^\d+$/.test(outervlan) || +outervlan < 0 || +outervlan > 4096)
    ) {
      toast.error("Please enter a valid Outer VLAN number between 0 and 4096.");
      return;
    }

    // Validate srcipv6 field
    const srcipv6 = brokerRequestBody.srcipv6;
    const srcipv6Regex = /:/;
    if (srcipv6 && !srcipv6Regex.test(srcipv6)) {
      toast.error(
        "Please enter a valid src IPv6 address in the correct format."
      );
      return;
    }

    // Validate smask field
    const smask = brokerRequestBody.smask;
    const smaskRegex = /:/;
    if (smask && !smaskRegex.test(smask)) {
      toast.error("Please enter a valid smask value.");
      return;
    }

    // Validate dstipv6 field
    const dstipv6 = brokerRequestBody.dstipv6;
    const dstipv6Regex = /:/;

    if (dstipv6 && !dstipv6Regex.test(dstipv6)) {
      toast.error("Please enter a valid IPv6 address in the incorrect  format");
      return;
    }

    // Validate dmask field
    const dmask = brokerRequestBody.dmask;
    const dmaskRegex = /:/;
    if (dmask && !dmaskRegex.test(dmask)) {
      toast.error("Please enter a valid dmask value.");
      return;
    }

    const cleanedRequestBody = removeEmptyFields(brokerRequestBody);

    await dispatch(setRuleData(cleanedRequestBody));

    setBrokerRequestBody({
      action: "permit",
      stats: "disabled",
      srcmac: "",
      destmac: "",
      ethertype: "",
      ipdst: "",
      ipsrc: "",
      srcipv6: "",
      smask: "",
      dstipv6: "",
      dmask: "",
      ttl: "",
      src_l4port: "",
      dst_l4port: "",
      protocol: "",
      deviceId: deviceId,
      mapId: EditMap?.mapId,
      ruleId: "",
      innervlan: "",
      outervlan: "",
      isUpdate: false,
    });


    setIsRuleUpdated(false);
  }, [brokerRequestBody, dispatch, deviceId, EditMap, isAdmin, isRuleUpdated, isRuleIdValid, isRuleIdAlreadyExists, removeEmptyFields, setBrokerRequestBody, setIsRuleUpdated]);



  const handleInputChange = useMemo(() => {
    return (fieldName, value) => {
      setBrokerRequestBody((prevState) => ({
        ...prevState,
        [fieldName]: value,
      }));
    };
  }, []);

  const handleReset = () => {
    // Reset the value to an initial state (e.g., empty string)
    setBrokerRequestBody({
      action: "permit",
      stats: "disabled",
      isMatchAll: false,
      srcmac: "",
      destmac: "",
      ethertype: "",
      ipdst: "",
      ipsrc: "",
      srcipv6: "",
      smask: "",
      dstipv6: "",
      dmask: "",
      ttl: "",
      src_l4port: "",
      dst_l4port: "",
      protocol: "",
      innervlan: "",
      outervlan: "",
      ruleId: "",
      deviceId: deviceId,
      mapId: EditMap?.mapId,
      isUpdate: editRuleData ? false : true,
    });
    setIsRuleUpdated(false);
  };

  const isSubmitDisabled = useMemo(() => {
    return !brokerRequestBody.ruleId || !brokerRequestBody.stats || !brokerRequestBody.action || brokerRequestBody.isMatchAll === undefined;
  }, [brokerRequestBody.ruleId, brokerRequestBody.stats, brokerRequestBody.action, brokerRequestBody.isMatchAll]);

  return (
    <>
      <Formik onSubmit={handleSubmit}>
        {({ }) => (
          <Form>
            <Row>
              <Col xs={2} md={2}>
                <Form.Group className="mb-3">
                  <Row>
                    <Col xs={5}>
                      <Form.Label className="fw-bold">Map ID</Form.Label>
                    </Col>
                    <Col xs={7}>
                      <Form.Control
                        type="text"
                        name="map_Id"
                        placeholder="Map ID"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        className="form-control"
                        size="sm"
                        disabled={!isAdmin}
                        value={brokerRequestBody?.mapId}
                        onChange={(e) => handleInputChange("mapId", e.target.value)}
                        readOnly={brokerRequestBody?.mapId}
                      />
                    </Col>
                  </Row>
                </Form.Group>
                
              </Col>
              <Col xs={2} md={2}>
                
                <Form.Group className="mb-3">
                  <Row>
                    <Col xs={5}>
                      <Form.Label className="fw-bold">Rule ID*</Form.Label>
                    </Col>
                    <Col xs={7}>
                      <Form.Control
                        type="text"
                        name="ruleId"
                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                        placeholder="Rule ID"
                        size="sm"
                        className="form-control"
                        value={brokerRequestBody?.ruleId}
                        readOnly={isRuleUpdated}
                        disabled={!isAdmin}
                        onChange={(e) => {
                          setBrokerRequestBody({
                            ...brokerRequestBody,
                            ruleId: e.target.value,
                          });
                        }}
                        onWheel={(e) => e.preventDefault()}
                      />
                    </Col>
                  </Row>
                </Form.Group>
              </Col>
              <Col xs={8} md={8} >
                <Row>
                  <Col xs={4} md={4}>
                    <Row>
                      <Col xs={4}>
                        <Form.Label className="fw-bold">Action* :</Form.Label>
                      </Col>
                      <Col xs={8} className="hstack">
                        <Form.Check
                          type="checkbox"
                          id="permit"
                          name="permit"
                          label="Permit"
                          className="me-2"
                          disabled={!isAdmin}
                          checked={brokerRequestBody.action === "permit"}
                          onChange={() => {
                            setBrokerRequestBody({
                              ...brokerRequestBody,
                              action: "permit",
                            });
                          }}
                        />
                        <Form.Check
                          type="checkbox"
                          id="deny"
                          name="deny"
                          label="Deny"
                          disabled={!isAdmin}
                          checked={brokerRequestBody.action === "deny"}
                          onChange={() => {
                            setBrokerRequestBody({
                              ...brokerRequestBody,
                              action: "deny",
                            });
                          }}
                        />
                      </Col>
                    </Row>

                  </Col>
                  <Col xs={4} md={4}>
                    <Row>
                      <Col xs={4} md={4}>
                        <Form.Label className="fw-bold mb-0 me-0">Stats* :</Form.Label>
                      </Col>
                      <Col xs={8} md={8}>
                        <div className="hstack">
                          <Form.Check
                            type="checkbox"
                            id="enabled"
                            className="me-2"
                            name="stats"
                            label="Enabled"
                            checked={brokerRequestBody.stats === "enabled"}
                            disabled={!isAdmin}
                            onChange={() => {
                              setBrokerRequestBody({
                                ...brokerRequestBody,
                                stats: "enabled",
                              });
                            }}
                          />
                          <Form.Check
                            type="checkbox"
                            id="disabled"
                            name="stats"
                            label="Disabled"
                            disabled={!isAdmin}
                            checked={brokerRequestBody.stats === "disabled"}
                            onChange={() => {
                              setBrokerRequestBody({
                                ...brokerRequestBody,
                                stats: "disabled",
                              });
                            }}
                          />
                        </div>
                      </Col>
                    </Row>
                  </Col>

                  <Col xs={3} md={3}>
                    <div className="d-flex align-items-center">
                      <Form.Label className="fw-bold mb-0 me-2">Match All* :</Form.Label>
                      <div className="form-check form-switch">
                        <Form.Check
                          style={{ fontSize: "11px" }}
                          type="checkbox"
                          id="enabled"
                          name="isMatchAll"
                          disabled={!isAdmin}
                          checked={brokerRequestBody.isMatchAll === true}
                          onChange={(e) => {
                            setBrokerRequestBody({
                              ...brokerRequestBody,
                              isMatchAll: e.target.checked,
                            });
                          }}
                        />
                      </div>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
            <div >
              <Table striped bordered hover >
                <tbody>
                  <tr>
                    <td>L2</td>
                    <td colSpan={4}>
                      <Row>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Src MAC"
                          >
                            <Field
                              type="text"
                              name="srcmac"
                              id="srcmac"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.srcmac
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  srcmac: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Dst MAC"
                          >
                            <Field
                              type="text"
                              name="destmac"
                              id="destmac"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.destmac
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  destmac: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Ethertype"
                          >
                            <Field
                              type="text"
                              name="ethertype"
                              id="ethertype"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.ethertype
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  ethertype: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Inner VLAN"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="innervlan"
                              id="innervlan"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.innervlan
                              }
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}

                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                const newValue = e.target.value;
                                if (
                                  newValue === "" ||
                                  (parseInt(newValue, 10) >= 0 &&
                                    parseInt(newValue, 10) <= 4096)
                                ) {
                                  setBrokerRequestBody({
                                    ...brokerRequestBody,
                                    innervlan: newValue,
                                  });
                                }
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Outer VLAN"
                          >
                            <Field
                              type="number"
                              name="outervlan"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              id="outervlan"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.outervlan
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                const newValue = e.target.value;
                                if (
                                  newValue === "" ||
                                  (parseInt(newValue, 10) >= 0 &&
                                    parseInt(newValue, 10) <= 4096)
                                ) {
                                  setBrokerRequestBody({
                                    ...brokerRequestBody,
                                    outervlan: newValue,
                                  });
                                }
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                      </Row>
                    </td>
                  </tr>
                  <tr>
                    <td>L3</td>
                    <td colSpan={4}>
                      <Row>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Dst IP"
                          >
                            <Field
                              type="text"
                              name="ipdst"
                              id="ipdst"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.ipdst}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  ipdst: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Src IP"
                          >
                            <Field
                              type="text"
                              name="ipsrc"
                              id="ipsrc"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.ipsrc}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  ipsrc: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Src IPv6"
                          >
                            <Field
                              type="text"
                              name="srcipv6"
                              id="srcipv6"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.srcipv6
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  srcipv6: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="SMASK"
                          >
                            <Field
                              type="text"
                              name="smask"
                              id="smask"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.smask}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  smask: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Dst IPv6"
                          >
                            <Field
                              type="text"
                              name="dstipv6"
                              id="dstipv6"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.dstipv6
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  dstipv6: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="DMASK"
                          >
                            <Field
                              type="text"
                              name="dmask"
                              id="dmask"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.dmask}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  dmask: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="TTL"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="ttl"
                              id="ttl"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.ttl}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                const inputValue = e.target.value;
                                if (
                                  !isNaN(inputValue) &&
                                  inputValue >= 0 &&
                                  inputValue <= 255
                                ) {
                                  setBrokerRequestBody({
                                    ...brokerRequestBody,
                                    ttl: inputValue,
                                  });
                                }
                                // Optionally, you can add an else condition to display an error message if the input is invalid.
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                      </Row>


                    </td>
                  </tr>
                  <tr>
                    <td>L4</td>
                    <td colSpan={4}>
                      <Row>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Src Port"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="src_l4port"
                              id="src_l4port"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.src_l4port
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  src_l4port: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Dst Port"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="dst_l4port"
                              id="dst_l4port"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.dst_l4port
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  dst_l4port: e.target.value,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="Protocol"
                          >
                            <Field
                              type="text"
                              name="protocol"
                              id="protocol"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.protocol
                              }
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => {
                                const inputValue = e.target.value;
                                const alphabeticValue = inputValue.replace(
                                  /[^a-zA-Z]/g,
                                  ""
                                );
                                setBrokerRequestBody({
                                  ...brokerRequestBody,
                                  protocol: inputValue,
                                });
                              }}
                            />
                          </FloatingLabel>
                        </Col>
                      </Row>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div>
            <br />
            {isAdmin && (
              <Row>
                <Col>
                  <div className="d-grid gap-2">
                    <Button variant="secondary" onClick={handleReset} >
                      Reset
                    </Button>
                  </div>
                </Col>
                <Col>
                  <>
                    <div className="d-grid gap-2">
                      <Button variant="primary" onClick={handleSubmit} disabled={isSubmitDisabled}>
                        {editRuleData ? "Update Rule" : "Add Rule"}
                      </Button>
                    </div>
                  </>
                </Col>
              </Row>
            )}
          </Form>
        )}
      </Formik>
    </>
  );
}

export default RuleConfig;
