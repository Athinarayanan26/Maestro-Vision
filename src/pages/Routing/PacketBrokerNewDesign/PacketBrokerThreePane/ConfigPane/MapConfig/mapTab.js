import React, { useState, useEffect } from "react";
import ACLStats from "../../../../../DeviceManagement/Pro/PacketProker/ACLStats";
import {
  CardBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Modal,
  ModalBody,
  ModalHeader,
} from "reactstrap";
import classnames from "classnames";
import { useAdvancedPacketBroker } from "../../Context/Context";
import Mapconfig from "./mapConfig";
import RuleList from "../RuleConfig/RuleList";
import RuleStats from "../RuleConfig/RuleStatistics";
import RuleConfig from "../RuleConfig/RuleConfig";
import MapInterfaceInNOut from "./MapInterfaceInNOut";
import { useDispatch } from "react-redux";
import { getOverviewData } from "../../../../../../store/actions";
import ACLRuleToAction from "../ACLRuleToAction/ACLRuleToAction";

const MapConfiguration = () => {
  const {
    EditMap,
    ConfTab,
    setConfTab,
    selectedGroup,
    deviceId,
    selectedDeviceOSVersion,
    setSelectedGroup,
  } = useAdvancedPacketBroker();
  const [editingRuleId, setEditingRuleId] = useState(null);
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (ConfTab === "RuleConf") {
      setIsRuleModalOpen(true);
    }
  }, [ConfTab, deviceId, dispatch]);

  const cardHeaderToggle = (tab) => {
    if (ConfTab !== tab) {
      setConfTab(tab);
      if (tab === "MapOverview") {
        dispatch(getOverviewData({ deviceId }));
      }
    }
  };

  const handleEditRule = (ruleId) => {
    setEditingRuleId(ruleId);
    setIsRuleModalOpen(true);
  };

  const handleAddRule = () => {
    setEditingRuleId(null);
    setIsRuleModalOpen(true);
  };

  const closeRuleModal = () => {
    setIsRuleModalOpen(false);
    setEditingRuleId(null);
    if (ConfTab === "RuleConf") {
      setConfTab("RuleList");
    } else if (ConfTab === "GroupConfig") {
      setSelectedGroup(() => null);
    }
  };

  console.log("Selected grp : ", selectedGroup);

  const MapID = selectedGroup.replace("group_", "");
  console.log("MapID : ", MapID);

  return (
    <div>
      {selectedDeviceOSVersion === "OCTEONTX" && (
        <>
        <h2>&nbsp; &nbsp; Map {MapID}</h2>
        </>
      )}
      <div className="card-header align-items-center d-flex w-100 h-10">
        <div className="flex-shrink-0 ms-2 ">
          <Nav
            tabs
            className="nav justify-content-end nav-tabs-custom rounded card-header-tabs border-bottom-0"
          >
            {selectedDeviceOSVersion !== "OCTEONTX" && (
              <>
                <NavItem>
                  <NavLink
                    style={{ cursor: "pointer" }}
                    className={classnames({ active: ConfTab === "MapConf" })}
                    onClick={() => {
                      cardHeaderToggle("MapConf");
                    }}
                  >
                    Map
                  </NavLink>
                </NavItem>
                {EditMap && (
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({ active: ConfTab === "RuleList" })}
                      onClick={() => {
                        cardHeaderToggle("RuleList");
                      }}
                    >
                      Filter Criteria
                    </NavLink>
                  </NavItem>
                )}
                {EditMap && (
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: ConfTab === "Statistics",
                      })}
                      onClick={() => {
                        cardHeaderToggle("Statistics");
                      }}
                    >
                      Stats
                    </NavLink>
                  </NavItem>
                )}
              </>
            )}
            {selectedDeviceOSVersion === "OCTEONTX" && (
              <>
                <NavItem>
                  <NavLink
                    style={{ cursor: "pointer" }}
                    className={classnames({
                      active: ConfTab === "",
                    })}
                    onClick={() => {
                      cardHeaderToggle("");
                    }}
                  >
                    Map
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink
                    style={{ cursor: "pointer" }}
                    className={classnames({
                      active: ConfTab === "GroupConfig",
                    })}
                    onClick={() => {
                      cardHeaderToggle("GroupConfig");
                    }}
                  >
                    Filter Criteria
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink
                    style={{ cursor: "pointer" }}
                    className={classnames({
                      active: ConfTab === "GroupStatistics",
                    })}
                    onClick={() => {
                      cardHeaderToggle("GroupStatistics");
                    }}
                  >
                    Stats
                  </NavLink>
                </NavItem>
              </>
            )}
          </Nav>
        </div>
      </div>
      <CardBody className="p-2" style={{ minHeight: "70vh" }}>
        <TabContent activeTab={ConfTab} className="text-muted">
          {selectedDeviceOSVersion !== "OCTEONTX" && (
            <>
              <TabPane tabId="MapConf" id="mapconfig">
                <Mapconfig />
              </TabPane>

              {EditMap && (
                <TabPane tabId="RuleList" id="filterconfigtable">
                  {
                    <RuleList
                      onEditRule={handleEditRule}
                      onAddRule={handleAddRule}
                    />
                  }
                </TabPane>
              )}
              {EditMap && (
                <TabPane tabId="Statistics" id="filterconfigstats">
                  <RuleStats />
                </TabPane>
              )}
            </>
          )}
          {selectedDeviceOSVersion === "OCTEONTX" && (
            <>
              <TabPane tabId="GroupConfig" id="GroupConfig">
                {/* <ACLRuleToAction /> */}
              </TabPane>
              {EditMap && (
                <TabPane tabId="GroupConfig" id="GroupConfig">
                  <ACLRuleToAction />
                </TabPane>
              )}
              <TabPane tabId="GroupStatistics" id="GroupStatistics">
                <ACLStats groupId={selectedGroup} />
              </TabPane>
            </>
          )}
        </TabContent>
      </CardBody>

      <Modal isOpen={isRuleModalOpen} toggle={closeRuleModal} size="xl">
        <ModalHeader toggle={closeRuleModal}>
          {editingRuleId
            ? `Edit Rule for Map ${EditMap?.mapId}`
            : `Add Rule for Map ${EditMap?.mapId}`}
        </ModalHeader>
        <ModalBody>
          <RuleConfig ruleId={editingRuleId} />
        </ModalBody>
      </Modal>
    </div>
  );
};

export default MapConfiguration;
