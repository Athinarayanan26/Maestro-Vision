import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionBody,
  Button,
  Input,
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
    return temp?.["Ingress Config"]?.["Rule To Action"];
  };

  

  useEffect(() => {
    if (EditMap?.["Group ID"]) {
      if (loading) return;
      setSelectedGroup(() => "group_" + EditMap["Group ID"]);
    }
  }, [EditMap]);

  const defaultAction = useMemo(() => {
    if (EditMap) {
      if (EditMap["Group ID"]) {
        let IGid = EditMap.from;
        return findActionList(IGid);
      } else {
        let IGid = EditMap.data?.mapData.from;
        return findActionList(IGid);
      }
    } else {
      return selectedAction?.map((a) => a.replace("Action ", ""));
    }
  }, [EditMap, selectedAction, pro_getrule2actiondata]);

  const prevInputs = useRef({ deviceId: null, group: null });
const hasFetched = useRef(false);

useEffect(() => {
  if (!selectedGroup || !selectedDevice || loading) return;

  const deviceId = selectedDevice;
  const group = selectedGroup;

  const valuesChanged =
    prevInputs.current.deviceId !== deviceId ||
    prevInputs.current.group !== group;

  if (!valuesChanged || hasFetched.current) return;

  prevInputs.current = { deviceId, group };
  hasFetched.current = true;

  fetchGroupRule();
}, [selectedDevice, selectedGroup]);

useEffect(() => {
  hasFetched.current = false;
}, [selectedGroup, selectedDevice]);


  const fetchGroupRule = () => {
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
              action: defaultAction?.[key] ?? defaultAction?.[0] ?? "",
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
              action: defaultAction?.[key] ?? defaultAction?.[0] ?? "",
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
        console.error(errorMessage);
        toast.error(errorMessage);
      })
      .finally(() => setLoading(false));
  };
  const handleInputChange = (key, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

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
        isNew: true,
      },
    }));

    setFormData((prev) => ({
      ...prev,
      [newRuleId]: {
        ruleIndex: newRuleId,
        action: defaultAction[0],
        isNew: true,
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
      .catch(() => {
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
    } catch {
      toast.error("An error occurred while updating configuration");
    }
  };

  const handleDropdownClick = (e) => {
    e.stopPropagation();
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
    setSelectedRows((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  if (loading) return <LoadingState />;

  return (
    <div style={{ position: "relative" }}>
      <div className="p-1 d-flex flex-row justify-content-end">
        {!showNewRuleInput ? (
          <div
            className="d-flex flex-row gap-2 justify-content-end"
            style={{ padding: "0px 5px" }}
          >
            <button
              disabled={selectedRows.length === 0 || loading}
              style={{
                ...DeleteButton,
                padding: 0,
                fontSize: "14px",
                width: "28px",
                height: "28px",
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteRule();
              }}
              data-toggle="tooltip"
              data-placement="left"
              title="Unbind"
            >
              <i className="ri-delete-bin-line" />
            </button>

            <button
              className="btn btn-success mb-2 btn-sm"
              disabled={loading}
              data-toggle="tooltip"
              data-placement="left"
              title="Add rule"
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
              }}
            >
              <i className="ri-add-circle-line" />
            </button>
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
              data-toggle="tooltip"
              data-placement="left"
              title="Add rule"
              color="success"
              onClick={handleAddRule}
              style={{
                background: "#10b981",
                borderColor: "#10b981",
                padding: "6px 10px",
                fontSize: "14px",
                borderRadius: "4px",
              }}
            >
              Add
            </Button>

            <Button
             data-toggle="tooltip"
             data-placement="left"
             title="Clear"
              color="danger"
              onClick={() => setShowNewRuleInput(false)}
              style={{
                background: "rgb(255, 230, 230)",
                color: "rgb(239, 68, 68)",
                border: "1px solid rgb(239, 68, 68)",
                padding: "6px 10px",
                fontSize: "14px",
                borderRadius: "4px",
              }}
            >
              x
            </Button>
          </div>
        )}
      </div>
      <div style={{ padding: "20px" }}>
        {Object.keys(ruleList).length === 0 ? (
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
                          type="checkbox"
                          checked={selectedRows.includes(key)}
                          onClick={handleDropdownClick}
                          onChange={() => handleRowSelect(key)}
                        />
                        <div>Rule ID: {key}</div>
                      </div>
                      <div>
                        <Input
                          type="select"
                          value={formData[key]?.action ?? ""}
                          onChange={(e) =>
                            handleInputChange(key, "action", e.target.value)
                          }
                          onClick={handleDropdownClick}
                          style={{ marginRight: "8px", width: "150px" }}
                        >
                          <option value="">Select Action</option>
                          {pro_getactiondata?.ActionList &&
                            Object.entries(pro_getactiondata.ActionList).map(
                              ([actionName, actionId]) => (
                                <option key={actionName} value={actionName}>
                                  {actionName}
                                </option>
                              )
                            )}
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
                      onSubmit={fetchGroupRule}
                    />
                  </AccordionBody>
                </AccordionItem>
              </Accordion>
            ))}
            <div className="d-flex justify-content-center mt-2">
              <Button onClick={handleSubmit}>
                <i class="ri-links-line"></i> Rule to Action
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ACLRuleToAction;
