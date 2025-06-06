import React, { useState, useEffect, useRef } from "react";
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
  Button,
} from "reactstrap";
import classnames from "classnames";
import { useAdvancedPacketBroker } from "../../Context/Context";
import Mapconfig from "./mapConfig";
import RuleList from "../RuleConfig/RuleList";
import RuleStats from "../RuleConfig/RuleStatistics";
import RuleConfig from "../RuleConfig/RuleConfig";
import { useDispatch, useSelector } from "react-redux";
import { getOverviewData } from "../../../../../../store/actions";
import ACLRuleToAction from "../ACLRuleToAction/ACLRuleToAction";
import ACLIngressViewer from "../ACLRuleToAction/ACLIngressViewer";
import ACLStats from "../../../../../DeviceManagement/Pro/PacketProker/ACLStats";
import {
  iconStyles,
  interfaceIndexStyles,
} from "../../../../../DeviceManagement/Pro/CommonStyle";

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
  const statsRef = useRef();
  const pro_groupLoading = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_groupLoading
  );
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

  return (
    <div>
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
                      active: ConfTab === "GroupMap",
                    })}
                    onClick={() => {
                      cardHeaderToggle("GroupMap");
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
                </NavItem>{" "}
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
              <TabPane tabId="GroupMap" id="GroupMap">
                <ACLIngressViewer />
              </TabPane>
              <TabPane tabId="GroupConfig" id="GroupConfig">
                <ACLRuleToAction />
              </TabPane>
              <TabPane tabId="GroupStatistics" id="GroupStatistics">
                <div className="d-flex flex-column">
                  <div className="d-flex justify-content-end gap-2 p-2">
                    <Button
                      id="resetButton"
                      type="button"
                      onClick={() => {
                        statsRef.current?.handleClear();
                      }}
                      style={interfaceIndexStyles.resetButton}
                      title="Clear Stats"
                      aria-label="Clear Stats"
                    >
                      <i className="ri-eraser-line" style={iconStyles.base} />
                    </Button>
                  </div>

                  <ACLStats
                    ref={statsRef}
                    groupId={selectedGroup}
                    isReloading={pro_groupLoading}
                  />
                </div>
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
