import React, { useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  UncontrolledTooltip,
} from "reactstrap";
import { Link } from "react-router-dom";
import classnames from "classnames";

import DeviceOverview from "./DeviceOverview";
import DeviceInterface from "./DeviceInterface";
import DeviceXconnect from "./DeviceXconnect";
import DevicePacketBroker from "./DevicePacketBroker";

const DeviceComponents = (props) => {
  const [arrowNavTab, setarrowNavTab] = useState("1");
  const arrowNavToggle = (tab) => {
    if (arrowNavTab !== tab) {
      setarrowNavTab(tab);
    }
  };

  return (
    <>
      <Container fluid>
        <Row>
          <Col xxl={12}>
            {/* <h5 className="mb-3">Arrow Nav tabs</h5> */}
            <Card>
              <CardBody>
                <Nav
                  pills
                  className="nav nav-pills arrow-navtabs nav-success bg-light mb-3"
                >
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "1",
                      })}
                      onClick={() => {
                        arrowNavToggle("1");
                      }}
                    >
                      Overview
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "2",
                      })}
                      onClick={() => {
                        arrowNavToggle("2");
                      }}
                    >
                      Interface
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "3",
                      })}
                      onClick={() => {
                        arrowNavToggle("3");
                      }}
                    >
                      XConnect
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      style={{ cursor: "pointer" }}
                      className={classnames({
                        active: arrowNavTab === "4",
                      })}
                      onClick={() => {
                        arrowNavToggle("4");
                      }}
                    >
                      PacketBroker
                    </NavLink>
                  </NavItem>
                </Nav>

                <TabContent activeTab={arrowNavTab} className="text-muted">
                  <TabPane tabId="1" id="arrow-overview">
                    <DeviceOverview />
                  </TabPane>
                  <TabPane tabId="2" id="arrow-profile">
                    <DeviceInterface />
                  </TabPane>
                  <TabPane tabId="3" id="arrow-contact">
                    <DeviceXconnect />
                  </TabPane>
                  <TabPane tabId="4" id="arrow-contact">
                    <DevicePacketBroker />
                  </TabPane>
                </TabContent>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default DeviceComponents;
