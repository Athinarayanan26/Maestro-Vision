import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { Button } from "reactstrap";
import {
  getGroupPriorityData,
  getGroupRuleByIdData,
  getGroupRuleData,
} from "../../../../store/actions";
import ACLConfigRuleTabs from "./ACLConfigRuleTabs";
import { LoadingState } from "../Interfaces/IngressGroup/IngressCommon";
import ACLGroupConfig from "./ACLGroupconfig";
import axios from "axios";
import { SET_ACL_GROUP_PRIORITY_LIST } from "../../../../helpers/url_helper";
import { toast } from "react-toastify";

// Constants
const GROUP_PREFIX = "group_";

// Utility functions
const formatGroupId = (id) => id?.replace("Group ", GROUP_PREFIX);
const unformatGroupId = (id) => id?.replace(GROUP_PREFIX, "Group ");

// Memoize the Tab button styles
const useTabButtonStyles = (selectedTab) =>
  useMemo(
    () => (tabName) => ({
      height: "28px",
      padding: "0 10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      borderRadius: "4px",
      background: selectedTab === tabName ? "#f0f7ff" : "transparent",
      border: `1px solid ${selectedTab === tabName ? "#0d6efd" : "#e0e0e0"}`,
      color: selectedTab === tabName ? "#0d6efd" : "#666",
      fontSize: "13px",
      fontWeight: selectedTab === tabName ? "500" : "400",
    }),
    [selectedTab]
  );

const ACLConfiguration = forwardRef(({ groupId }, ref) => {
  const dispatch = useDispatch();
  const { id: deviceId } = useParams();
  const GroupConfigRef = useRef();
  const [selectedGroup, setSelectedGroup] = useState(groupId);
  const [selectedTab, setSelectedTab] = useState("group");
  const [ruleList, setRuleList] = useState({});
  const [activeRule, setActiveRule] = useState("");
  const [editedTabs, setEditedTabs] = useState({});
  const [selectedRule, setSelectedRule] = useState({});
  const [isNewRuleOpen, setIsNewRuleOpen] = useState(true);

  const pro_groupLoading = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_groupLoading
  );

  const pro_getgroupRuleByIddata = useSelector(
    (state) =>
      state?.AdvancedPP_reducer?.pro_getgroupRuleByIddata?.AclGroups || {}
  );

  const pro_getgroupruledata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getgroupruledata?.AclGroups || {}
  );

  useImperativeHandle(ref, () => ({
    reloadConfig: () => fetchGroupRule(groupId),
  }));

  const resetRuleState = () => {
    setRuleList({});
    setEditedTabs({});
    setSelectedRule({});
    setActiveRule("");
    setIsNewRuleOpen(true);
  };

  useEffect(() => {
    const aclId = formatGroupId(selectedGroup);
    const rules = pro_getgroupruledata[aclId]?.RuleList || {};

    if (activeRule !== "new") {
      if (JSON.stringify(rules) !== JSON.stringify(ruleList)) {
        if (rules && Object.keys(rules).length > 0) {
          const ruleKeys = Object.keys(rules);
          setRuleList(rules);
          handleTabChange(ruleKeys[0]);
        } else {
          resetRuleState();
        }
      }
    }
  }, [pro_getgroupruledata, selectedGroup]);

  useEffect(() => {
    const aclId = formatGroupId(selectedGroup);
    const groupData = pro_getgroupRuleByIddata[aclId];

    if (groupData?.Rules) {
      const ruleKeys = Object.keys(groupData.Rules);
      if (ruleKeys.length > 0) {
        const key = ruleKeys[0];
        const rule = groupData.Rules[key];
        const temp = {
          index: key,
          ruleCfg: rule?.["Rule Cfg"] || rule?.["rule_cfg"] || {},
          ruleType: rule?.["Rule Type"] || rule?.["rule_type"] || {},
        };
        setSelectedRule(temp);
      }
    }
  }, [pro_getgroupRuleByIddata, selectedGroup]);

  const fetchGroupRule = (group) => {
    resetRuleState();
    setSelectedGroup(group);
    const aclId = formatGroupId(group);
    if (aclId) {
      dispatch(getGroupRuleData({ deviceId, group: aclId }));
    }
  };

  const fetchGroupPriority = () => {
    const aclId = formatGroupId(selectedGroup);
    const payload = {
      deviceId,
      group: aclId,
    };
    dispatch(getGroupPriorityData(payload));
  };

  useEffect(() => {
    const aclId = formatGroupId(selectedGroup);

    if (aclId && deviceId && !pro_groupLoading) {
      fetchGroupPriority();
    }
  }, [selectedGroup, deviceId, dispatch]);

  const handleSelectACL = (key) => {
    const formatted = key.includes(GROUP_PREFIX) ? unformatGroupId(key) : key;

    // Only update if selectedGroup has changed
    if (formatted !== selectedGroup) {
      setSelectedGroup(formatted);
      fetchGroupRule(formatted);
    }
  };

  const handleAddRule = (newRuleId) => {
    const temp = {
      index: 0,
      ruleCfg: {},
    };
    setRuleList((prev) => ({
      ...prev,
      [newRuleId]: temp,
    }));
    setSelectedRule(temp);
    setIsNewRuleOpen(true);
    setActiveRule(newRuleId);
  };

  const updateRuleList = (ruleId, updatedData) => {
    if (ruleId in ruleList) {
      setRuleList((prev) => ({
        ...prev,
        [ruleId]: {
          ...prev[ruleId],
          ...updatedData,
        },
      }));
    }
  };

  const handleTabChange = (ruleId) => {
    setActiveRule(ruleId);
    const aclId = formatGroupId(selectedGroup);
    const payload = {
      deviceId,
      group: aclId,
      id: ruleId,
    };

    setIsNewRuleOpen(false);

    if (!ruleList[ruleId]) {
      setRuleList((prev) => ({
        ...prev,
        [ruleId]: {
          index: 0,
          ruleCfg: {},
        },
      }));
    }

    dispatch(getGroupRuleByIdData(payload));
  };

  const getTabButtonStyles = useTabButtonStyles(selectedTab);

  const handleSubmit = async (payload) => {
    try {
      const response = await axios.post(SET_ACL_GROUP_PRIORITY_LIST, payload);

      if (response?.statusCode === 200) {
        toast.success(response?.message || `Rule updated successfully`);
      } else {
        toast.error(response?.message || `Failed to update rule`);
      }
      fetchGroupPriority();
    } catch (error) {
      console.error(error);
      toast.error(`Failed to update rule`);
    } finally {
      // setIsLoading(false);
    }
  };

  return (
    <>
      {pro_groupLoading ? (
        <LoadingState />
      ) : selectedGroup ? (
        <div className="acl-tabs-container p-3">
          {/* Tab Buttons */}{" "}
          <div className="d-flex justify-content-space gap-2 mb-1">
            <div>
              {" "}
              <Button
                id="saveButton"
                onClick={() => GroupConfigRef.current.submitForm()}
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
                  color: "#10b981",
                }}
              >
                {/* {isSaving ? (
          <Spinner size="sm" style={{ width: "14px", height: "14px" }} />
        ) : ( */}
                <i className="ri-save-line" style={{ fontSize: "14px" }}></i>
                {/* )} */}
              </Button>
            </div>{" "}
            <div className="d-flex justify-content-end gap-2 mb-1">
              <Button
                onClick={() => setSelectedTab("group")}
                style={getTabButtonStyles("group")}
              >
                <span>Groups</span>
              </Button>
              <Button
                onClick={() => setSelectedTab("rule")}
                style={getTabButtonStyles("rule")}
              >
                <span>Rules</span>
              </Button>
            </div>
          </div>
          {/* Tabs Content */}
          {selectedTab === "group" && (
            <ACLGroupConfig
              ref={GroupConfigRef}
              selectedGroup={formatGroupId(selectedGroup)}
              onSave={handleSubmit}
            />
          )}
          {selectedTab === "rule" && (
            <ACLConfigRuleTabs
              tabList={Object.keys(ruleList)}
              activeRule={activeRule}
              selectedRule={selectedRule}
              editedTabs={editedTabs}
              selectedGroup={selectedGroup}
              deviceId={deviceId}
              onTabChange={handleTabChange}
              onTabAdd={handleAddRule}
              updateRuleList={updateRuleList}
              onSubmit={handleSelectACL}
            />
          )}
        </div>
      ) : (
        <div className="text-center mt-5 p-5">
          <h4 className="text-muted">Select an ACL to view configuration</h4>
        </div>
      )}
    </>
  );
});

ACLConfiguration.displayName = "ACLConfiguration";

export default React.memo(ACLConfiguration);
