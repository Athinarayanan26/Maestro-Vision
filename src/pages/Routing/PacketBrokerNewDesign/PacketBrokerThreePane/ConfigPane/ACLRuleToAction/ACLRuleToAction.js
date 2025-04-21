import React, { useEffect, useMemo, useState } from "react";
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
import {
  GET_ACL_GROUP_RULE_LIST,
  UPDATE_INGRESS_GROUP_CONFIG_DATA,
} from "../../../../../../helpers/url_helper";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { DeleteButton } from "../../../../../DeviceManagement/Pro/CommonStyle";
import RuleConfigForm from "./RuleConfigForm";
import { getRule2actionData } from "../../../../../../store/actions";
import { LoadingState } from "../../../../../DeviceManagement/Pro/Interfaces/IngressGroup/IngressCommon";
import { useEdgesState, useNodesState } from "@xyflow/react";

const ACLRuleToAction = () => {
  const {
    selectedDevice,
    setSelectedGroup,
    selectedGroup,
    selectedAction,
    setConfigModal,
    EditMap,
    allNodes,
    setAllNodes,
    setAllEdges,
  } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [ruleList, setRuleList] = useState({});
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});
  const [openAccordion, setOpenAccordion] = useState(null);
  const [newRuleId, setNewRuleId] = useState("");
  const [showNewRuleInput, setShowNewRuleInput] = useState(false);
  const pro_getactiondata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getactiondata
  );
  const pro_getrule2actiondata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getrule2actiondata
  );

  const findActionList = (IGid) => {
    let temp = pro_getrule2actiondata.Id[IGid];
    let to = temp["Ingress Config"]?.["Rule To Action"];
    return to;
  };
  // Separate effect to handle selectedGroup
  useEffect(() => {
    if (EditMap?.["Group ID"]) {
      setSelectedGroup(() => "group_" + EditMap["Group ID"]);
    }
  }, [EditMap]);

  const defaultAction = useMemo(() => {
    if (EditMap) {
      if (EditMap["Group ID"]) {
        let temp = EditMap.to.match(/\d+/g);
        if (temp?.length > 0) {
          let IGid = EditMap.from;
          return findActionList(IGid);
        }
        return temp;
      } else {
        let IGid = EditMap.data?.mapData.from;
        return findActionList(IGid);
      }
    } else {
      return selectedAction?.map((a) => a.replace("Action ", ""));
    }
  }, [EditMap, selectedAction, pro_getrule2actiondata]);

  useEffect(() => {
    const groupIdFromEditMap = EditMap?.["Group ID"];

    if (!selectedGroup || !selectedDevice) return;

    setLoading(true);

    const payload = {
      deviceId: selectedDevice,
      group: selectedGroup,
    };

    axios
      .post(GET_ACL_GROUP_RULE_LIST, payload)
      .then((response) => {
        const rules = response?.AclGroups?.[selectedGroup]?.RuleList || {};

        const updatedRules = Object.entries(rules).reduce(
          (acc, [key, rule]) => {
            acc[key] = {
              ...rule,
              action: defaultAction[key] ?? defaultAction[0],
              isNew: false,
            };
            return acc;
          },
          {}
        );

        setRuleList(updatedRules);

        const initialFormData = Object.entries(updatedRules).reduce(
          (acc, [key]) => {
            acc[key] = {
              ruleIndex: key,
              action: defaultAction[key] ?? defaultAction[0],
              isNew: false,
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
      .finally(() => setLoading(false));
  }, [EditMap?.["Group ID"], selectedGroup, selectedDevice]);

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
        isNew: true, // New rule is marked as new
      },
    }));

    setFormData((prev) => ({
      ...prev,
      [newRuleId]: {
        ruleIndex: newRuleId,
        action: defaultAction[0],
        isNew: true, // Mark as new in form data
      },
    }));

    setOpenAccordion(newRuleId);
    setNewRuleId("");
    setShowNewRuleInput(false);
  };

  const handleDeleteRule = () => {
    let ingressId = selectedGroup.replace("group_", "IG");

    const updatedRules = selectedRows.reduce((acc, key) => {
      acc[key] = 0;
      return acc;
    }, {});

    const payload = {
      deviceId: selectedDevice,
      isUpdate: true,
      "Ingress Id": {
        [ingressId]: {
          "Ingress Config": {
            "Rule To Action": updatedRules,
          },
        },
      },
    };

    axios
      .post(UPDATE_INGRESS_GROUP_CONFIG_DATA, payload)
      .then((response) => {
        console.log("Response", response);
        if (response?.status === 200 || response?.statusCode === 200) {
          toast.success(
            response?.data?.message || "Configuration updated successfully"
          );
          dispatch(getRule2actionData({ deviceId: selectedDevice }));
          setAllNodes([]);
          setAllEdges([]);
          setConfigModal(false);
        } else {
          toast.error(
            response?.data?.message || "Failed to update configuration"
          );
        }
      })
      .catch((error) => {
        toast.error("An error occurred while updating configuration");
      });
  };

  const handleSubmit = async () => {
    const transformedData = Object.entries(formData).reduce(
      (acc, [ruleId, data]) => {
        if (data?.action) {
          acc[String(ruleId)] = Number(data.action);
        }
        return acc;
      },
      {}
    );

    let ingressId = selectedGroup.replace("group_", "IG");

    const payload = {
      deviceId: selectedDevice,
      isUpdate: true,
      "Ingress Id": {
        [ingressId]: {
          "Ingress Config": {
            "Rule To Action": transformedData,
          },
        },
      },
    };

    try {
      const response = await axios.post(
        UPDATE_INGRESS_GROUP_CONFIG_DATA,
        payload
      );
      if (response?.status === 200 || response?.statusCode === 200) {
        toast.success(
          response?.data?.message || "Configuration updated successfully"
        );
        dispatch(getRule2actionData({ deviceId: selectedDevice }));
        setAllNodes([]);
        setAllEdges([]);
        setConfigModal(false);
      } else {
        toast.error(
          response?.data?.message || "Failed to update configuration"
        );
      }
    } catch (error) {
      toast.error("An error occurred while updating configuration");
    }
  };

  const handleDropdownClick = (e) => {
    e.stopPropagation(); // Prevent dropdown from toggling the accordion
  };

  const updateRuleList = (ruleId, updatedData) => {
    setRuleList((prev) => ({
      ...prev,
      [ruleId]: {
        ...prev[ruleId],
        ...updatedData,
      },
    }));
  };

  const handleRowSelect = (key) => {
    setSelectedRows((prev) => {
      if (prev.includes(key)) {
        return prev.filter((item) => item !== key);
      } else {
        return [...prev, key];
      }
    });
  };
  if (loading) {
    return <LoadingState />;
  }
  return (
    <div style={{ position: "relative" }}>
      <div className="p-1 d-flex flex-row   justify-content-end">
        {/* Show Add Button or Input Section */}
        {!showNewRuleInput ? (
          <div
            style={{
              padding: "0px 5px",
            }}
            className="d-flex flex-row gap-2 justify-content-end"
          >
            <Button
              disabled={selectedRows.length === 0 || loading}
              style={{
                ...DeleteButton,
                padding: 0,
                fontSize: "14px",
                width: "28px",
                height: "28px",
              }}
              onClick={(e) => {
                e.stopPropagation(); // Prevent toggle on delete button click
                handleDeleteRule();
              }}
            >
              <i className="ri-delete-bin-line" />
            </Button>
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
                fontSize: "14px",
                color: "#10b981",
                // cursor: loading ? "pointer" : "not-allowed",
              }}
            >
              <i className="ri-add-circle-line"></i>
            </Button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "8px" }}>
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
          <div
            style={{ alignItems: "center" }}
            className="d-flex justify-content-center"
          >
            <Spinner color="info" />
          </div>
        ) : Object.keys(ruleList).length === 0 ? (
          <div style={{ textAlign: "center", color: "#888" }}>
            No rules available.
          </div>
        ) : (
          <>
            {Object.entries(ruleList).map(([key, rule]) => (
              <Accordion
                key={key}
                open={openAccordion === key ? key : ""}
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
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "20px",
                        }}
                      >
                        <Input
                          onClick={handleDropdownClick} // Stop accordion toggle on dropdown click
                          type="checkbox"
                          checked={selectedRows.includes(key)}
                          onChange={() => handleRowSelect(key)}
                        />
                        <div>Rule ID: {key}</div>
                      </div>{" "}
                      <div>
                        {/* Action Dropdown */}
                        <Input
                          type="select"
                          value={formData[key]?.action ?? ""}
                          onChange={(e) => {
                            e.preventDefault();
                            handleInputChange(key, "action", e.target.value);
                          }}
                          onClick={handleDropdownClick} // Stop accordion toggle on dropdown click
                          style={{ marginRight: "8px", width: "150px" }}
                        >
                          <option value="">Select Action</option>
                          {pro_getactiondata?.ActionList
                            ? Object.entries(pro_getactiondata.ActionList).map(
                                ([actionName, actionId]) => (
                                  <option key={actionName} value={actionName}>
                                    {actionName}
                                  </option>
                                )
                              )
                            : ""}
                        </Input>
                      </div>
                    </div>
                  </AccordionHeader>
                  <AccordionBody accordionId={key}>
                    <RuleConfigForm
                      deviceId={selectedDevice}
                      groupid={selectedGroup}
                      newRule={key}
                      isNew={ruleList[key]?.isNew}
                      updateRuleList={updateRuleList}
                      selectedRule={ruleList[key]}
                    />
                  </AccordionBody>
                </AccordionItem>
              </Accordion>
            ))}
            <div className="d-flex justify-content-center mt-2">
              <Button
                onClick={() => {
                  handleSubmit();
                }}
              >
                Submit
              </Button>
            </div>{" "}
          </>
        )}
      </div>
    </div>
  );
};

export default ACLRuleToAction;
