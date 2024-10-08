import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Form, Row, Col, FloatingLabel, Table, Button } from "react-bootstrap";
import { Formik, Field } from "formik";
import {  setRuleData } from "../../../../../../store/actions";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast, ToastContainer } from "react-toastify";
import * as Yup from "yup";

function RuleConfig() {
  const { EditMap, editRuleData, deviceId, isAdmin, setEditRuleData } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [isRuleUpdated, setIsRuleUpdated] = useState(false);
  const [ruleIdError, setRuleIdError] = useState("");
  const [brokerRequestBody, setBrokerRequestBody] = useState({
    deviceId: deviceId,
    mapId: EditMap?.mapId,
    ruleId: editRuleData?.ruleId,
    isUpdate: false,
    action: "permit",
    stats: "disabled",
  });
  const [errors, setErrors] = useState({});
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
    const newErrors = {};
    const mandatoryFields = ["ruleId", "action", "stats"];
    const missingFields = mandatoryFields.filter(
      (field) => !brokerRequestBody[field]
    );

    if (missingFields.length > 0) {
      const missingFieldsString = missingFields.join(", ");
      toast.error(
        `Mandatory fields ${missingFieldsString} are missing or have invalid values.`
      );
      missingFields.forEach(field => {
        newErrors[field] = `${field} is required`;
      });
    }

    if (isRuleIdValid) {
      toast.error("Given Rule ID Already Exits.");
      newErrors.ruleId = "Given Rule ID Already Exists.";
    }

    if (!brokerRequestBody.isMatchAll) {
      const l2l3l4Fields = ['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'protocol', 'innervlan', 'outervlan'];
      const filledFields = l2l3l4Fields.filter(field => brokerRequestBody[field]);

      if (filledFields.length === 0) {
        toast.error("Either Match All should be selected or at least one L2/L3/L4 field should be filled.");
        newErrors.matchAll = "Either select Match All or fill at least one L2/L3/L4 field";
      }
    }

    // Example valid input: "AA:BB:CC:DD:EE:FF" [range(0-9,a-f,A-F)] (ex: Aa:00:01:0c:23:CC)
    const srcmacRegex = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;
    if (
      brokerRequestBody.srcmac &&
      !srcmacRegex.test(brokerRequestBody.srcmac)
    ) {
      toast.error(
        "Please enter a valid Src MAC address in the format 'AA:BB:CC:DD:EE:FF'."
      );
      newErrors.srcmac = "Range: 0-9, a-f, A-F\n" +
        "Format: AA:BB:CC:DD:EE:FF\n" +
        "Example: Aa:00:01:0c:23:CC";
    }

    // Example valid input: "AA:BB:CC:DD:EE:FF" [range(0-9,a-f,A-F] (ex: Aa:00:01:0c:23:CC)
    const destmacRegex = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;
    if (
      brokerRequestBody.destmac &&
      !destmacRegex.test(brokerRequestBody.destmac)
    ) {
      toast.error(
        "Please enter a valid dest MAC address in the format 'AA:BB:CC:DD:EE:FF' [range(0-9,a-f,A-F] (ex: Aa:00:01:0c:23:CC)."
      );
      newErrors.destmac = "[range(0-9,a-f,A-F] (ex: Aa:00:01:0c:23:CC).";
    }

    // Example valid input: "0x0A00" 0x0800,0x0806,etc
    const ethertypeRegex = /^0x[0-9a-fA-F]+$/;
    if (
      brokerRequestBody.ethertype &&
      !ethertypeRegex.test(brokerRequestBody.ethertype)
    ) {
      toast.error("Please enter a valid Ethertype in the format '0x0A00'.");
      newErrors.ethertype = "'0x0A00' (ex: 0x0800,0x0806,etc).";
    }

    // Example valid input: 1000 
    const innervlan = brokerRequestBody.innervlan;
    if (
      innervlan &&
      (!/^\d+$/.test(innervlan) || +innervlan < 0 || +innervlan > 4096)
    ) {
      toast.error("Please enter a valid Inner VLAN number between 0 and 4096.");
      newErrors.innervlan = "Inner VLAN number between 0 and 4096.";
    }

    // Example valid input: 2000
    const outervlan = brokerRequestBody.outervlan;
    if (
      outervlan &&
      (!/^\d+$/.test(outervlan) || /[a-zA-Z]/.test(outervlan) || +outervlan < 0 || +outervlan > 4096)
    ) {
      toast.error("Please enter a valid Outer VLAN number between 0 and 4096. Only integers are allowed.");
      newErrors.outervlan = " Outer VLAN number between 0 and 4096. Only integers are allowed.";
    }

    // Example valid input: "2001:0db8:85a3:0000:0000:8a2e:0370:7334"
    const srcipv6 = brokerRequestBody.srcipv6;
    const srcipv6Regex = /:/;
    if (srcipv6 && !srcipv6Regex.test(srcipv6)) {
      toast.error(
        "Please enter a valid src IPv6 address in the correct format."
      );
      newErrors.srcipv6 = "src IPv6 address in the correct format.";
    }

    // Example valid input: "ffff:ffff:ffff:ffff::"
    const smask = brokerRequestBody.smask;
    const smaskRegex = /:/;
    if (smask && !smaskRegex.test(smask)) {
      toast.error("Please enter a valid smask value.");
      newErrors.smask = "smask value.";
    }

    // Example valid input: "2001:0db8:85a3:0000:0000:8a2e:0370:7334"
    const dstipv6 = brokerRequestBody.dstipv6;
    const dstipv6Regex = /:/;
    if (dstipv6 && !dstipv6Regex.test(dstipv6)) {
      toast.error("Please enter a valid IPv6 address in the incorrect format");
      newErrors.dstipv6 = " ex: '2001:0db8:85a3:0000:0000:8a2e:0370:7334'";
    }

    // Example valid input: "ffff:ffff:ffff:ffff::"
    const dmask = brokerRequestBody.dmask;
    const dmaskRegex = /:/;
    if (dmask && !dmaskRegex.test(dmask)) {
      toast.error("Please enter a valid dmask value.");
      newErrors.dmask = "Please enter a valid dmask value.";
    }

    // Validate TTL field
    const ttl = brokerRequestBody.ttl;
    if (ttl && (!/^\d+$/.test(ttl) || isNaN(parseInt(ttl)) || +ttl < 0 || +ttl > 255)) {
      toast.error("Please enter a valid integer TTL value between 0 and 255.");
      newErrors.ttl = "Please enter a valid integer TTL value between 0 and 255.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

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
    setEditRuleData({});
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

  return (
    <>
      <ToastContainer />
      <Formik onSubmit={handleSubmit}>
        {({ }) => (
          <Form>
            <Row>
              <Row className="align-items-center">
                <Col>
                  <Form.Group className="mb-0 d-flex align-items-center">
                    <Form.Label className="fw-bold me-2 mb-0">Map ID:</Form.Label>
                    <Form.Control
                      type="text"
                      name="mapId"
                      placeholder="Map ID"
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      className="form-control"
                      size="sm"
                      disabled={!isAdmin}
                      value={brokerRequestBody?.mapId}
                      onChange={(e) => handleInputChange("mapId", e.target.value)}
                      readOnly={brokerRequestBody?.mapId}
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group className="mb-0 d-flex align-items-center">
                    <Form.Label className="fw-bold me-2 mb-0">Rule ID*:</Form.Label>
                    <Form.Control
                      type="text"
                      name="ruleId"
                      onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                      placeholder="Rule ID"
                      size="sm"
                      className={`form-control ${errors.ruleId ? 'is-invalid' : ''}`}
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
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group className="mb-0 d-flex align-items-center">
                    <Form.Label className="fw-bold me-2 mb-0">Action<span className="text-danger">*</span>:</Form.Label>
                    <Form.Check
                      type="checkbox"
                      id="permit"
                      name="permit"
                      label="Permit"
                      className={`me-2 ${errors.action ? 'is-invalid' : ''}`}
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
                      className={errors.action ? 'is-invalid' : ''}
                      disabled={!isAdmin}
                      checked={brokerRequestBody.action === "deny"}
                      onChange={() => {
                        setBrokerRequestBody({
                          ...brokerRequestBody,
                          action: "deny",
                        });
                      }}
                    />
                  </Form.Group>
                  {errors.action && <div className="text-danger small">{errors.action}</div>}
                </Col>
                <Col>
                  <Form.Group className="mb-0 d-flex align-items-center">
                    <Form.Label className="fw-bold me-2 mb-0">Stats*:</Form.Label>
                    <Form.Check
                      type="checkbox"
                      id="enabled"
                      className={`me-2 ${errors.stats ? 'is-invalid' : ''}`}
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
                      className={errors.stats ? 'is-invalid' : ''}
                      disabled={!isAdmin}
                      checked={brokerRequestBody.stats === "disabled"}
                      onChange={() => {
                        setBrokerRequestBody({
                          ...brokerRequestBody,
                          stats: "disabled",
                        });
                      }}
                    />
                  </Form.Group>
                  {errors.stats && <div className="text-danger small">{errors.stats}</div>}
                </Col>
                <Col>
                  <Form.Group className="mb-0 d-flex align-items-center">
                    <Form.Label className="fw-bold me-2 mb-0">Match All*:</Form.Label>
                    <div className="form-check form-switch">
                      <Form.Check
                        style={{ fontSize: "11px", borderColor: brokerRequestBody.isMatchAll === false ? 'red' : '' }}
                        type="checkbox"
                        id="enabled"
                        name="isMatchAll"
                        disabled={!isAdmin}
                        className={`me-2 ${errors.isMatchAll && Object.values(brokerRequestBody).some(value => value) ? 'is-invalid' : ''}`}
                        checked={brokerRequestBody.isMatchAll === true}
                        onChange={(e) => {
                          setBrokerRequestBody({
                            ...brokerRequestBody,
                            isMatchAll: e.target.checked,
                          });
                        }}
                      />
                    </div>
                  </Form.Group>

                  {errors.isMatchAll && <div className="text-danger small">{errors.isMatchAll}</div>}
                </Col>
              </Row>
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.srcmac && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.srcmac && <div className="text-danger small">{errors.srcmac}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.destmac && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.destmac && <div className="text-danger small">{errors.destmac}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.ethertype && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.ethertype && <div className="text-danger small">{errors.ethertype}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.innervlan && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
                              style={{ height: "30px" }}
                              value={
                                isMatchAll ? "" : brokerRequestBody?.innervlan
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
                                    innervlan: newValue,
                                  });
                                }
                              }}
                            />
                          </FloatingLabel>
                          {errors.innervlan && <div className="text-danger small">{errors.innervlan}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.outervlan && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.outervlan && <div className="text-danger small">{errors.outervlan}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.ipdst && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.ipdst && <div className="text-danger small">{errors.ipdst}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.ipsrc && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.ipsrc && <div className="text-danger small">{errors.ipsrc}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.srcipv6 && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.srcipv6 && <div className="text-danger small">{errors.srcipv6}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.smask && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.smask && <div className="text-danger small">{errors.smask}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.dstipv6 && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.dstipv6 && <div className="text-danger small">{errors.dstipv6}</div>}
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
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.dmask && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                          {errors.dmask && <div className="text-danger small">{errors.dmask}</div>}
                        </Col>
                        <Col>
                          <FloatingLabel
                            controlId="floatingInput"
                            label="TTL (0-255)"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="ttl"
                              id="ttl"
                              size="sm"
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.ttl && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                              }}
                            />
                          </FloatingLabel>
                          {errors.ttl && <div className="text-danger small">{errors.ttl}</div>}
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
                            label="Src Port (1-65535)"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="src_l4port"
                              id="src_l4port"
                              size="sm"
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.src_l4port && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                            label="Dst Port (1-65535)"
                          >
                            <Field
                              type="number"
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                              name="dst_l4port"
                              id="dst_l4port"
                              size="sm"
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.dst_l4port && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
                            label="Protocol (tcp/udp/1-255)"
                          >
                            <Field
                              type="text"
                              name="protocol"
                              id="protocol"
                              size="sm"
                              className={`form-control ${!isMatchAll && !brokerRequestBody?.protocol && !['srcmac', 'destmac', 'ethertype', 'ipdst', 'ipsrc', 'srcipv6', 'smask', 'dstipv6', 'dmask', 'ttl', 'src_l4port', 'dst_l4port', 'innervlan', 'outervlan'].some(field => brokerRequestBody[field]) ? 'is-invalid' : ''}`}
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
              <Row className="justify-content-end">
                <Col xs="auto">
                  <Button variant="secondary" onClick={handleReset} className="me-2">
                    Reset
                  </Button>
                  <Button variant="primary" onClick={handleSubmit}>
                    {editRuleData?.ruleId ? "Update Rule" : "Add Rule"}
                  </Button>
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
