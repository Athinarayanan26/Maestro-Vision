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
                    <h6>Overview</h6>
                    <p className="mb-0">
                      Contrary to popular belief, you don’t have to work endless
                      nights and hours to create a{" "}
                      <Link to="#" className="text-decoration-underline">
                        <b>Fantastic Design</b>
                      </Link>{" "}
                      by using complicated 3D elements. Flat design is your
                      friend. Remember that. And the great thing about flat
                      design is that it has become more and more popular over
                      the years, which is excellent news to the beginner and
                      advanced designer.
                    </p>
                  </TabPane>
                  <TabPane tabId="2" id="arrow-profile">
                    <h6>Interface</h6>
                    <p className="mb-0">
                      Opposites attract, and that’s a fact. It’s in our nature
                      to be interested in the unusual, and that’s why using
                      contrasting colors in{" "}
                      <Link to="#" className="text-decoration-underline">
                        <b>Graphic Design</b>
                      </Link>{" "}
                      is a must. It’s eye-catching, it makes a statement, it’s
                      impressive graphic design. Increase or decrease the letter
                      spacing depending on the situation and try, try again
                      until it looks right, and each letter has the perfect spot
                      of its own.
                    </p>
                  </TabPane>
                  <TabPane tabId="3" id="arrow-contact">
                    <h6>XConnect</h6>
                    <p className="mb-0">
                      Consistency is the one thing that can take all of the
                      different elements in your design, and tie them all
                      together and make them work. In an awareness campaign, it
                      is vital for people to begin put 2 and 2 together and
                      begin to recognize your cause. Consistency piques people’s
                      interest is that it has become more and more popular over
                      the years, which is excellent news to the beginner and
                      advanced{" "}
                      <Link to="#" className="text-decoration-underline">
                        <b>Contact Designer</b>
                      </Link>
                      .
                    </p>
                  </TabPane>
                  <TabPane tabId="4" id="arrow-contact">
                    <h6>PacketBroker</h6>
                    <p className="mb-0">
                      Consistency is the one thing that can take all of the
                      different elements in your design, and tie them all
                      together and make them work. In an awareness campaign, it
                      is vital for people to begin put 2 and 2 together and
                      begin to recognize your cause. Consistency piques people’s
                      interest is that it has become more and more popular over
                      the years, which is excellent news to the beginner and
                      advanced{" "}
                      <Link to="#" className="text-decoration-underline">
                        <b>Contact Designer</b>
                      </Link>
                      .
                    </p>
                  </TabPane>
                </TabContent>
              </CardBody>
            </Card>
          </Col>
        </Row>

        <DeviceOverview />
        <DeviceInterface />
        <DeviceXconnect />
        <DevicePacketBroker />
      </Container>
    </>
  );
};

export default DeviceComponents;
