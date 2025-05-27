import React, { useEffect, useMemo, useState } from "react";
import { Card, CardBody, CardTitle } from "reactstrap";
import { useAdvancedPacketBroker } from "../../Context/Context";
import { useSelector } from "react-redux";

const ACLIngressViewer = () => {
  const pro_getrule2actiondata = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getrule2actiondata
  );

  const { selectedGroup } = useAdvancedPacketBroker();
  const [selectedIG, setSelectedIG] = useState("");

  const aclGroups = pro_getrule2actiondata?.AclGroups || {};
  const groupToIG = pro_getrule2actiondata?.GroupToIG || {};
  const groupRules = aclGroups?.[selectedGroup]?.Rules || {};

  // Map selectedGroup to its IG (fallback if not explicitly mapped)
  useEffect(() => {
    const mappedIG = groupToIG?.[selectedGroup];
    const fallbackIG = selectedGroup.replace("group_", "IG");
    setSelectedIG(mappedIG || fallbackIG);
  }, [selectedGroup, groupToIG]);

  const ruleToAction = useMemo(() => {
    return (
      pro_getrule2actiondata?.Id?.[selectedIG]?.["Ingress Config"]?.[
        "Rule To Action"
      ] || {}
    );
  }, [pro_getrule2actiondata, selectedIG]);

  return (
    <div className="p-3">
      {selectedIG && (
        <Card className="mb-4">
          <CardBody>
            <CardTitle tag="h5">ACL Flow View</CardTitle>

            <div
              style={{ display: "flex", alignItems: "stretch", gap: "1rem" }}
            >
              {/* IG Block */}
              <div
                style={{
                  flex: 1,
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                <strong>Ingress</strong>
                <div>{selectedIG}</div>
              </div>

              {/* Arrow 1 */}
              <div style={{ display: "flex", alignItems: "center" }}>➝</div>

              {/* Group Block */}
              <div
                style={{
                  flex: 1,
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                <strong>Group</strong>
                <div>{selectedGroup}</div>
              </div>

              {/* Arrow 2 */}
              <div style={{ display: "flex", alignItems: "center" }}>➝</div>

              {/* Actions Block */}
              <div
                style={{
                  flex: 2,
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "10px",
                }}
              >
                {Object.keys(ruleToAction).length > 0 ? (
                  <p style={{ paddingLeft: "20px", marginBottom: 0 }}>
                    {Object.entries(ruleToAction).map(([ruleId, action]) => {
                      return (
                        <p key={ruleId} style={{ marginBottom: "6px" }}>
                          <strong>Action - {action}</strong>
                        </p>
                      );
                    })}
                  </p>
                ) : (
                  <p style={{ marginBottom: 0 }}>No Actions</p>
                )}
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
};

export default ACLIngressViewer;
