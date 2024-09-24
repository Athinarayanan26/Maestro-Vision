import React, { useState, useEffect, useMemo , useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";
import { Form, Row, Col, FloatingLabel, Table, Button } from "react-bootstrap";
import { Formik, Field } from "formik";
import { setRuleData } from "../../../../../../store/actions";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { toast } from "react-toastify";
import * as Yup from "yup";

function ACLRuleConfig( ) {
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
    dip: "",
    dip_mask: "",
    dport_max: "",
    dport_min: "",
    proto_max: "",
    proto_min: "",
    sip: "",
    sip_mask: "",
    sport_max: "",
    sport_min: "",
    vlan_max: "",
    vlan_min: "",
  });

  const isMatchAll = brokerRequestBody?.isMatchAll || false;

  useEffect(() => {
    if (editRuleData === undefined) {
      setBrokerRequestBody((prevState) => ({
        ...prevState,
        ruleId: "",
        action: "",
        stats: "",
        dip: "",
        dip_mask: "",
        dport_max: "",
        dport_min: "",
        proto_max: "",
        proto_min: "",
        sip: "",
        sip_mask: "",
        sport_max: "",
        sport_min: "",
        vlan_max: "",
        vlan_min: "",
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
        dip: "",
        dip_mask: "",
        dport_max: "",
        dport_min: "",
        proto_max: "",
        proto_min: "",
        sip: "",
        sip_mask: "",
        sport_max: "",
        sport_min: "",
        vlan_max: "",
        vlan_min: "",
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
          dip: editRuleData?.dip,
          dip_mask: editRuleData?.dip_mask,
          dport_max: editRuleData?.dport_max,
          dport_min: editRuleData?.dport_min,
          proto_max: editRuleData?.proto_max,
          proto_min: editRuleData?.proto_min,
          sip: editRuleData?.sip,
          sip_mask: editRuleData?.sip_mask,
        sport_max: editRuleData?.sport_max,
        sport_min: editRuleData?.sport_min,
        vlan_max: editRuleData?.vlan_max,
        vlan_min: editRuleData?.vlan_min,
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
    dip: Yup.string().matches(/^(\d{1,3}\.){3}\d{1,3}$/, 'Please enter a valid IP address.'),
    dip_mask: Yup.number().min(0).max(32).integer(),
    dport_max: Yup.number().min(0).max(65535).integer(),
    dport_min: Yup.number().min(0).max(65535).integer(),
    proto_max: Yup.number().min(0).max(255).integer(),
    proto_min: Yup.number().min(0).max(255).integer(),
    sip: Yup.string().matches(/^(\d{1,3}\.){3}\d{1,3}$/, 'Please enter a valid IP address.'),
    sip_mask: Yup.number().min(0).max(32).integer(),
    sport_max: Yup.number().min(0).max(65535).integer(),
    sport_min: Yup.number().min(0).max(65535).integer(),
    vlan_max: Yup.number().min(0).max(4095).integer(),
    vlan_min: Yup.number().min(0).max(4095).integer(),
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
            {/* ... (keep the existing form fields) */}
            <div>
              <Table striped bordered hover>
                <tbody>
                  <tr>
                    <td>L2</td>
                    <td colSpan={4}>
                      <Row>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="VLAN Min">
                            <Field
                              type="number"
                              name="vlan_min"
                              id="vlan_min"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.vlan_min}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("vlan_min", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="VLAN Max">
                            <Field
                              type="number"
                              name="vlan_max"
                              id="vlan_max"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.vlan_max}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("vlan_max", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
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
                          <FloatingLabel controlId="floatingInput" label="Source IP">
                            <Field
                              type="text"
                              name="sip"
                              id="sip"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.sip}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("sip", e.target.value)}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Source IP Mask">
                            <Field
                              type="number"
                              name="sip_mask"
                              id="sip_mask"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.sip_mask}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("sip_mask", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Destination IP">
                            <Field
                              type="text"
                              name="dip"
                              id="dip"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.dip}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("dip", e.target.value)}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Destination IP Mask">
                            <Field
                              type="number"
                              name="dip_mask"
                              id="dip_mask"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.dip_mask}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("dip_mask", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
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
                          <FloatingLabel controlId="floatingInput" label="Source Port Min">
                            <Field
                              type="number"
                              name="sport_min"
                              id="sport_min"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.sport_min}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("sport_min", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Source Port Max">
                            <Field
                              type="number"
                              name="sport_max"
                              id="sport_max"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.sport_max}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("sport_max", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Destination Port Min">
                            <Field
                              type="number"
                              name="dport_min"
                              id="dport_min"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.dport_min}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("dport_min", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Destination Port Max">
                            <Field
                              type="number"
                              name="dport_max"
                              id="dport_max"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.dport_max}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("dport_max", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                      </Row>
                      <Row className="mt-2">
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Protocol Min">
                            <Field
                              type="number"
                              name="proto_min"
                              id="proto_min"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.proto_min}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("proto_min", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col>
                          <FloatingLabel controlId="floatingInput" label="Protocol Max">
                            <Field
                              type="number"
                              name="proto_max"
                              id="proto_max"
                              size="sm"
                              className="form-control"
                              style={{ height: "30px" }}
                              value={isMatchAll ? "" : brokerRequestBody?.proto_max}
                              disabled={isMatchAll || !isAdmin}
                              onChange={(e) => handleInputChange("proto_max", e.target.value)}
                              onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                            />
                          </FloatingLabel>
                        </Col>
                        <Col></Col>
                        <Col></Col>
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

export default ACLRuleConfig;
