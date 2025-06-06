import { useEffect, useMemo, useState, useRef } from "react";
import { Button, Input, Spinner, Table } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import {
  GET_ACL_GROUP_RULE_LIST,
  PRO_DELETE_ACL_RULE_URL,
  UPDATE_INGRESS_GROUP_CONFIG_DATA,
} from "../../../../../../helpers/url_helper";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  DeleteButton,
  EditButton,
  ViewButton,
} from "../../../../../DeviceManagement/Pro/CommonStyle";
import RuleConfigForm from "./RuleConfigForm";
import {
  getAclStatsData,
  getRule2actionData,
  resetAclStats,
} from "../../../../../../store/actions";
import { LoadingState } from "../../../../../DeviceManagement/Pro/Interfaces/IngressGroup/IngressCommon";
import CommonModal from "../../../../../../Components/Common/CommonModal";
import ACLDetailsView from "./ACLDetailsView";
import { Pagination } from "react-bootstrap";

const ACLRuleToAction = () => {
  const {
    selectedDevice,
    setSelectedGroup,
    selectedGroup,
    selectedAction,
    setConfigModal,
    EditMap,
    setAllNodes,
    setAllEdges,
  } = useAdvancedPacketBroker();
  const dispatch = useDispatch();
  const [ruleList, setRuleList] = useState({});
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});
  const [newRuleId, setNewRuleId] = useState("");
  const [isNewRule, setIsNewRule] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [showNewRuleInput, setShowNewRuleInput] = useState(false);
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [currentRuleEditing, setCurrentRuleEditing] = useState(null);
  const [modalType, setModalType] = useState("View");
  const [currentPage, setCurrentPage] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const itemsPerPage = 5;

  const pro_getactiondata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getactiondata
  );
  const pro_getrule2actiondata = useSelector(
    (state) => state.AdvancedPP_reducer.pro_getrule2actiondata
  );

  const { pro_aclStatsLoading, pro_getaclstatsdata } = useSelector(
    (state) => state?.AdvancedPP_reducer || {}
  );

  const ruleEntries = Object.entries(ruleList);
  const totalPages = Math.ceil(ruleEntries.length / itemsPerPage);
  const paginatedRules = ruleEntries.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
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
  }, [EditMap, loading]);

  const fetchACLStats = () => {
    const deviceId = selectedDevice;
    const group = selectedGroup;
    const payload = {
      deviceId,
      group,
    };

    if (group && !pro_aclStatsLoading) {
      dispatch(getAclStatsData(payload));
    }
  };

  useEffect(() => {
    fetchACLStats();
    const interval = setInterval(() => {
      fetchACLStats();
    }, 15000);

    return () => {
      dispatch(resetAclStats([]));
      clearInterval(interval);
    };
  }, [selectedDevice, selectedGroup]);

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
    if (loading || !selectedDevice || !selectedGroup) return;

    const deviceId = selectedDevice;
    const group = selectedGroup;

    const hasDeviceChanged = prevInputs.current.deviceId !== deviceId;
    const hasGroupChanged = prevInputs.current.group !== group;
    const valuesChanged = hasDeviceChanged || hasGroupChanged;

    if (!valuesChanged || hasFetched.current) return;

    prevInputs.current = { deviceId, group };
    hasFetched.current = true;

    fetchGroupRule();
  }, [selectedDevice, loading, selectedGroup]);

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
    setModalType("Edit");
    setIsNewRule(true);
    setCurrentRuleEditing(newRuleId);
    setConfigModalOpen(true);
    setNewRuleId("");
    setShowNewRuleInput(false);
  };

  const handleDeleteRule = (ruleId) => {
    let ingressId = selectedGroup.replace("group_", "IG");
    const rulesToDelete = ruleId ? [ruleId] : selectedRows;

    const updatedRules = rulesToDelete.reduce((acc, key) => {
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
          fetchGroupRule();
          setConfigModal(false);
          setSelectedRows([]);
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

  const handleDelete = async (index) => {
    const data = {
      deviceId: selectedDevice,
      group: selectedGroup,
      index,
    };
    setIsLoader(true);
    console.log("data", data);

    try {
      const response = await axios.delete(PRO_DELETE_ACL_RULE_URL, {
        data,
      });
      if (response?.statusCode === 200) {
        toast.success(response?.message || "Rule deleted successfully");
        fetchGroupRule();
        setIsLoader(false);
      } else {
        toast.error(response?.message || "Failed to delete rule");
      }
    } catch (error) {
      toast.error("Failed to delete rule");
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true); // start loader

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
    } finally {
      setIsSubmitting(false); // stop loader
    }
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

  const handleRuleAction = (ruleId, type) => {
    setCurrentRuleEditing(ruleId);
    setConfigModalOpen(true);
    setIsNewRule(false);
    setModalType(type);
  };

  const toggleConfigModal = () => {
    setConfigModalOpen(!configModalOpen);
  };

  if (loading) return <LoadingState />;

  return (
    <div style={{ position: "relative" }}>
      <div className="p-1 d-flex flex-row align-items-center justify-content-between">
        <p>Total Stats: {pro_getaclstatsdata?.sum || 0} </p>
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

              <Button
                id="add_new_map"
                color="success"
                title="Add rule"
                data-toggle="tooltip"
                data-placement="left"
                className="p-1 mb-2 mb-md-0"
                onClick={() => setShowNewRuleInput(true)}
              >
                Add Rule
              </Button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "8px" }}>
              <Input
                type="text"
                value={newRuleId}
                onChange={(e) => {
                  setNewRuleId(e.target.value);
                }}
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
          {totalPages > 0 && (
            <div className="d-flex flex-column flex-md-row align-items-center">
              <Pagination className="mb-2 mb-md-0 me-md-2">
                <Pagination.First
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                />
                <Pagination.Prev
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                />

                {/* Dynamically generated page number buttons */}
                {Array.from({ length: totalPages }, (_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <Pagination.Item
                      key={pageNum}
                      active={currentPage === pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </Pagination.Item>
                  );
                })}

                <Pagination.Next
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                />
                <Pagination.Last
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                />
              </Pagination>
            </div>
          )}
        </div>
      </div>
      <div>
        {Object.keys(ruleList).length === 0 ? (
          <div style={{ textAlign: "center", color: "#888" }}>
            No rules available.
          </div>
        ) : (
          <>
            <Table responsive bordered hover className="mb-3">
              <thead>
                <tr>
                  <th style={{ width: "40px" }}>
                    <Input
                      type="checkbox"
                      onChange={() => {
                        if (
                          selectedRows.length === Object.keys(ruleList).length
                        ) {
                          setSelectedRows([]);
                        } else {
                          setSelectedRows(Object.keys(ruleList));
                        }
                      }}
                      checked={
                        selectedRows.length === Object.keys(ruleList).length &&
                        Object.keys(ruleList).length > 0
                      }
                    />
                  </th>
                  <th>ID</th>
                  <th>Stats</th>
                  <th>Rule to Action</th>
                  <th>Filter</th>
                  <th style={{ width: "180px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRules.map(([ruleId, ruleData]) => (
                  <tr key={ruleId}>
                    {" "}
                    <td>
                      <Input
                        type="checkbox"
                        checked={selectedRows.includes(ruleId)}
                        onChange={() => handleRowSelect(ruleId)}
                      />
                    </td>
                    <td>{ruleId}</td>
                    <td>
                      {pro_getaclstatsdata?.[ruleId] ? (
                        pro_getaclstatsdata[ruleId]
                      ) : (
                        <>0</>
                      )}
                    </td>{" "}
                    <td>
                      {" "}
                      <div className="d-flex gap-2">
                        <Input
                          type="select"
                          value={formData[ruleId]?.action ?? ""}
                          onChange={(e) =>
                            handleInputChange(ruleId, "action", e.target.value)
                          }
                          style={{ width: "100px" }}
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
                    </td>
                    <td>
                      {" "}
                      <button
                        style={{
                          ...ViewButton,
                          padding: 0,
                          fontSize: "14px",
                          width: "28px",
                          height: "28px",
                        }}
                        onClick={() => handleRuleAction(ruleId, "View")}
                        data-toggle="tooltip"
                        data-placement="top"
                        title="View Rule config"
                      >
                        <i className="ri-eye-line"></i>
                      </button>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          style={{
                            ...EditButton,
                            padding: 0,
                            fontSize: "14px",
                            width: "28px",
                            height: "28px",
                          }}
                          onClick={() => handleRuleAction(ruleId, "Edit")}
                          data-toggle="tooltip"
                          data-placement="top"
                          title="Edit Rule"
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button
                          style={{
                            ...DeleteButton,
                            padding: 0,
                            fontSize: "14px",
                            width: "28px",
                            height: "28px",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(ruleId);
                          }}
                          data-toggle="tooltip"
                          data-placement="top"
                          title="Delete Rule"
                        >
                          {isLoader ? (
                            <Spinner size="sm" />
                          ) : (
                            <i className="ri-delete-bin-line" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <div className="d-flex justify-content-center mt-2">
              <Button
                onClick={handleSubmit}
                color="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Spinner size="sm" className="me-2" />
                ) : (
                  <i className="ri-links-line me-2"></i>
                )}
                Update
              </Button>
            </div>
          </>
        )}
      </div>
      {/* Configuration Modal */}
      <CommonModal
        isOpen={configModalOpen}
        toggle={toggleConfigModal}
        title={`${
          modalType !== "View" ? modalType : ""
        } Rule: ${currentRuleEditing}`}
      >
        {modalType === "View" ? (
          <ACLDetailsView
            deviceId={selectedDevice}
            newRule={currentRuleEditing}
            group={selectedGroup}
            isNewRule={isNewRule}
          />
        ) : (
          <RuleConfigForm
            deviceId={selectedDevice}
            groupid={selectedGroup}
            newRule={currentRuleEditing}
            isNew={ruleList[currentRuleEditing]?.isNew}
            updateRuleList={updateRuleList}
            selectedRule={ruleList[currentRuleEditing]}
            onSubmit={() => {
              fetchGroupRule();
              toggleConfigModal();
            }}
          />
        )}
      </CommonModal>
    </div>
  );
};

export default ACLRuleToAction;
