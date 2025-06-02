import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { GET_ACL_GROUP_RULE } from "../../../../../../helpers/url_helper";
import axios from "axios";

const ACLDetailsView = ({ deviceId, group, newRule, isNewRule }) => {
  const [ruleIsLoading, setRuleIsLoading] = useState(true);
  const [selectedRule, setSelectedRule] = useState(null);

  const fetchACLStats = () => {
    const payload = {
      deviceId,
      group,
      id: newRule,
    };

    axios
      .post(GET_ACL_GROUP_RULE, payload)
      .then((response) => {
        const ruleData = response?.AclGroups?.[group]?.Rules?.[newRule];
        const temp = ruleData?.["Rule Cfg"] || ruleData?.["rule_cfg"];
        const rule = {
          index: parseInt(newRule),
          ruleType: ruleData?.["Rule Type"] || ruleData?.["rule_type"],
          ruleCfg: {
            ...(temp || {}),
          },
        };

        setSelectedRule(rule);
      })
      .catch((error) => {
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "Failed to load rules";
        toast.error(errorMessage);
      })
      .finally(() => {
        setRuleIsLoading(false);
      });
  };

  useEffect(() => {
    !isNewRule && fetchACLStats();
  }, [deviceId, group, isNewRule, newRule]);

  return (
    <div>
      <h4>Selected Rule Detail</h4>

      {ruleIsLoading ? (
        <p style={{ marginTop: 20, color: "#666" }}>Loading selected rule...</p>
      ) : (
        <div
          style={{
            padding: 10,
            backgroundColor: "#eef",
            borderRadius: 8,
            border: "1px solid #99c",
          }}
        >
          <p>
            <strong>Rule ID:</strong> {selectedRule?.index}
          </p>
          <p>
            <strong>Rule Type:</strong> {selectedRule?.ruleType}
          </p>
          <p>
            <strong>Rule Config</strong>
          </p>
          <div style={{ padding: "0px 10px" }}>
            {selectedRule &&
              Object.entries(selectedRule?.ruleCfg).map(([k, v]) => (
                <p key={k}>
                  <strong>{k}:</strong> {String(v)}
                </p>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ACLDetailsView;
