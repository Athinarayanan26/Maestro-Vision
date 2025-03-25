import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionBody,
  Button,
  Input,
  Spinner,
} from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { GET_ACL_GROUP_RULE_LIST } from "../../../../../../helpers/url_helper";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import axios from "axios";
import {
  DeleteButton,
  iconStyles,
  EditButton,
  interfaceIndexStyles,
} from "../../../../../DeviceManagement/Pro/CommonStyle";
import RuleConfigForm from "./RuleConfigForm";

const ACLRuleToAction = () => {
  const { selectedDevice, selectedGroup, selectedAction } =
    useAdvancedPacketBroker();

  const [ruleList, setRuleList] = useState({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(null);
  const [newRuleId, setNewRuleId] = useState("");
  const [showNewRuleInput, setShowNewRuleInput] = useState(false);
  const [defaultAction, setDefaultAction] = useState([]);

  const { pro_getactiondata } = useSelector((state) => ({
    pro_getactiondata: state?.AdvancedPP_reducer?.pro_getactiondata,
  }));

  useEffect(() => {
    if (selectedAction) {
      let temp = selectedAction.map((item) => item.replace("Action ", ""));
      console.log("temp", temp);
      setDefaultAction(temp);
    }
  }, [selectedAction]);

  useEffect(() => {
    if (!selectedGroup || !selectedDevice) return;
    setLoading(true); // Start loading

    const payload = {
      deviceId: selectedDevice,
      group: selectedGroup,
    };

    axios
      .post(GET_ACL_GROUP_RULE_LIST, payload)
      .then((response) => {
        const rules = response?.AclGroups?.[selectedGroup]?.RuleList || {};
        setRuleList(rules);

        const initialFormData = Object.entries(rules).reduce(
          (acc, [key, rule]) => {
            acc[key] = {
              ruleIndex: key,
              action: "",
            };
            return acc;
          },
          {}
        );

        setFormData(initialFormData);
      })
      .catch((error) => {
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "Failed to load rules";
        toast.error(errorMessage);
      })
      .finally(() => setLoading(false)); // Stop loading after fetch
  }, [selectedDevice, selectedGroup]);

  // Handle input changes
  const handleInputChange = (key, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  // Toggle accordion
  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  // Handle adding a new rule
  const handleAddRule = () => {
    if (!newRuleId) {
      toast.warning("Please enter a Rule ID.");
      return;
    }

    if (ruleList[newRuleId]) {
      toast.error("Rule ID already exists. Please enter a unique Rule ID.");
      return;
    }

    setRuleList((prev) => ({
      ...prev,
      [newRuleId]: {
        "Rule Cfg": {
          description: "New Rule Description",
          priority: 1,
        },
      },
    }));

    setFormData((prev) => ({
      ...prev,
      [newRuleId]: {
        ruleIndex: newRuleId,
        action: "",
      },
    }));

    // Open the accordion for the newly added rule
    setOpenAccordion(newRuleId);
    setNewRuleId(""); // Reset input after adding
    setShowNewRuleInput(false); // Hide input section after adding
  };

  // Handle deleting a rule
  const handleDeleteRule = (key) => {
    setRuleList((prev) => {
      const updatedList = { ...prev };
      delete updatedList[key];
      return updatedList;
    });

    setFormData((prev) => {
      const updatedFormData = { ...prev };
      delete updatedFormData[key];
      return updatedFormData;
    });

    if (openAccordion === key) {
      setOpenAccordion(null);
    }
  };

  return (
    <div>
      <div className="p-1 d-flex flex-row   justify-content-between">
        <div>
          {" "}
          <strong>{selectedGroup || "N/A"}</strong>
        </div>
        <div className="p-1 d-flex flex-row justify-content-between"></div>

        {/* Show Add Button or Input Section */}
        {!showNewRuleInput ? (
          <Button
            className="btn btn-success mb-2 btn-sm"
            disabled={loading}
            onClick={() => setShowNewRuleInput(true)}
            style={{
              width: "28px",
              height: "28px",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
              background: "#e6fff0",
              border: "1px solid #10b981",
              fontSize: "13px",
              color: "#10b981",
              cursor: loading ? "pointer" : "not-allowed",
            }}
          >
            <i className="ri-add-circle-line"></i>
          </Button>
        ) : (
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            <Input
              type="text"
              value={newRuleId}
              onChange={(e) => setNewRuleId(e.target.value)}
              placeholder="Enter Rule ID"
              style={{ width: "200px" }}
            />
            <Button
              color="success"
              onClick={handleAddRule}
              style={{
                background: "#10b981",
                borderColor: "#10b981",
                padding: "6px 12px",
                fontSize: "14px",
                borderRadius: "4px",
              }}
            >
              Add
            </Button>
          </div>
        )}
      </div>
      <div style={{ padding: "20px" }}>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Spinner color="info" size="xl">
              Loading...
            </Spinner>
          </div>
        ) : Object.keys(ruleList).length === 0 ? (
          <div style={{ textAlign: "center", color: "#888" }}>
            No rules available.
          </div>
        ) : (
          <>
            {" "}
            {Object.entries(ruleList).map(([key, rule]) => (
              <Accordion
                key={key}
                open={openAccordion}
                toggle={() => toggleAccordion(key)}
              >
                <AccordionItem>
                  <AccordionHeader targetId={key}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                        gap: "20px",
                      }}
                    >
                      <div>Rule ID: {key}</div>
                      <div>
                        {/* Action Dropdown */}
                        <Input
                          type="select"
                          value={formData[key]?.action ?? ""}
                          onChange={(e) =>
                            handleInputChange(key, "action", e.target.value)
                          }
                          style={{ marginRight: "8px", width: "150px" }}
                        >
                          <option value="">Select Action</option>
                          {pro_getactiondata?.Id &&
                            Object.entries(pro_getactiondata.Id).map(
                              ([actionName, actionId]) => (
                                <option key={actionId} value={actionId}>
                                  {actionName}
                                </option>
                              )
                            )}
                        </Input>
                      </div>{" "}
                      <div>
                        {" "}
                        <Button
                          style={{
                            ...DeleteButton,
                            padding: "4px 8px",
                            fontSize: "16px",
                          }}
                          onClick={() => handleDeleteRule(key)}
                        >
                          <i className="ri-delete-bin-line" />
                        </Button>
                      </div>
                    </div>
                  </AccordionHeader>

                  {/* Accordion Body */}
                  <AccordionBody accordionId={key}>
                    <div className="p-1 d-flex flex-row   justify-content-between">
                      <div>
                        {" "}
                        <strong>Rule Configuration:</strong>
                      </div>
                      <div className="p-1 d-flex flex-row justify-content-between">
                        <Button style={{ ...EditButton }}>
                          <i className="ri-edit-line" />
                        </Button>
                        <Button
                          id="refreshButton"
                          style={interfaceIndexStyles.refreshButton}
                        >
                          <i
                            className="ri-refresh-line"
                            style={iconStyles.base}
                          ></i>
                        </Button>
                      </div>
                    </div>
                    <RuleConfigForm
                      deviceId={selectedDevice}
                      groupid={selectedGroup}
                      // selectedRule={key}
                      // groupData={groupData}
                      // onRefresh={handleRefresh}
                    />{" "}
                  </AccordionBody>
                </AccordionItem>
              </Accordion>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ACLRuleToAction;
