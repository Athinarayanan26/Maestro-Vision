import React, { useState } from 'react';
import {
  Card,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Button
} from "reactstrap";
import FlowTabs from './centerPane/flowTabs';
import DevicePane from './centerPane/devicePane';
import ToolsPane from './centerPane/toolsPane';
import classnames from "classnames";
import { FaServer, FaTools } from "react-icons/fa";
import { LuZoomOut, LuZoomIn } from "react-icons/lu";
import { MdFitScreen } from "react-icons/md";
import UiAccordions from './leftPane/devices';
import PacketBrokerIndex from './centerPane/graph';
import { FaChevronUp, FaChevronDown } from 'react-icons/fa';
const PBIndex = () => {
  const [isFirstCollapsed, setIsFirstCollapsed] = useState(false);
  const [isCenterBottomCollapsed, setIsCenterBottomCollapsed] = useState(false);
  const [arrowNavTab, setarrowNavTab] = useState("1");

  const toggleFirst = () => setIsFirstCollapsed(!isFirstCollapsed);
  const toggleCenterBottom = () => setIsCenterBottomCollapsed(!isCenterBottomCollapsed);
  const arrowNavToggle = (tab) => {
    if (arrowNavTab !== tab) {
      setarrowNavTab(tab);
    }
  };

  return (
    <React.Fragment>

      <Card style={{
        marginTop: '73px',
        padding: '6px',

        flexDirection: 'row',
      }} >
        <Card style={{
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.3s ease',
          width: '6vh'
        }} >
          <Button
            onClick={() => {
              toggleFirst();
            }}
          >
            {isFirstCollapsed ? <FaChevronDown /> : <FaChevronUp />}
          </Button>
          <Button
            onClick={() => {
              arrowNavToggle("1");
            }}
          >
            <FaServer />
          </Button>
          <Button
            onClick={() => {
              arrowNavToggle("2");
            }}
          >
            <FaTools />
          </Button>
          <Button
          >
            <LuZoomOut />
          </Button>
          <Button
          >
            <LuZoomIn />
          </Button>
          <Button
          >
            <MdFitScreen />
          </Button>
        </Card>
        <Card style={{
          transition: 'all 0.3s ease',
          width: isFirstCollapsed ? '0%' : '10%',
        }} >
          <TabContent activeTab={arrowNavTab} className="text-muted">
            <TabPane tabId="1" id="arrow-overview">
              {arrowNavTab == 1 ? <DevicePane /> : ""}
            </TabPane>

            <TabPane tabId="2" id="arrow-overview">
              {arrowNavTab == 2 ? <ToolsPane
                toggleFirst={toggleFirst}
                isFirstCollapsed={isFirstCollapsed}
                toggleCenterBottom={toggleCenterBottom}
                isCenterBottomCollapsed={isCenterBottomCollapsed}
              /> : ""}
            </TabPane>
            <TabPane tabId="3" id="arrow-overview">
              {arrowNavTab == 3 ? <UiAccordions /> : ""}
            </TabPane>
          </TabContent>
        </Card>
        <Card style={{

          width: isFirstCollapsed ? '100%' : '90%',

        }} >
          <PacketBrokerIndex />
        </Card>
      </Card>

    </React.Fragment>
  );
};

export default PBIndex;
