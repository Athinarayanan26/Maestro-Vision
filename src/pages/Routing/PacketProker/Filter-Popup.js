import { React, useState, useEffect } from "react";
import {
  Form,
  Button,
  FloatingLabel,
  Row,
  Col,
  Table,
  ButtonGroup,
} from "react-bootstrap";
import { MdModeEditOutline, MdDelete } from "react-icons/md";

export default function FilterPopup({ sectionName, configuringMap, configuringRule }) {
  const [key, setKey] = useState(sectionName);
  const [mapGeneral, setMapGeneral] = useState({
    name:'',
    id:null
  })
  const [ruleForm, setRuleForm] = useState({
    ruleId: null,
    filteringMode: "",
    l2: { srcmac: "", destmac: "", vlan: "", ethertype: "" },
    l3: {
      ipdst: "",
      ipsrc: "",
      srcipv6: "",
      smask: "",
      dstipv6: "",
      dmask: "",
      ttl: "",
    },
    l4: { src_l4port: "", dst_l4port: "", protocol: "" },
    stats: "",
    match_all: "",
  });

  const onFormSubmit = () => {

    console.log(ruleForm);
  };

  const onInput = (value, id) => {
    setRuleForm({
      ...ruleForm,
      [id]: value,
    });
  };

  const onMapGeneralInput = (value, id) => {
    setMapGeneral({
      ...mapGeneral,
      [id]: value,
    });
  };


  const availableFilterOutput = (value, laneKey, portKey) => {
    setRuleForm((prevState) => ({
      ...prevState,
      [laneKey]: {
        ...prevState[laneKey],
        [portKey]: value,
      },
    }));
  };

  useEffect(() => {
    console.log(ruleForm);
  }, [ruleForm]);

  switch (key) {
    case "general":
      return (
        <div>
          <Row className="g-2">
            
            <Col md>
              <FloatingLabel label="ID">
                <Form.Control type="text" placeholder="Password" onChange={(event) =>
                          onMapGeneralInput(event.target.value, "id")
                        }/>
              </FloatingLabel>
            </Col>
            <Col md>
              <FloatingLabel
                controlId="floatingInput"
                label="Push Vlan"
                className="mb-3"
              >
                <Form.Control type="number" placeholder="push-vlan" onChange={(event) =>
                          onMapGeneralInput(event.target.value, "pushvlan")
                        }/>
              </FloatingLabel>
            </Col>
          </Row>
          <Row>
            <Col>
              <div className="d-grid gap-2">
                <Button variant="primary" size="lg" type="submit" onClick={() => configuringMap(mapGeneral)}>
                  Create
                </Button>
                <Button variant="danger" hidden type="submit" onClick={()=> alert("On delete function")}>
                  Delete
                </Button>
              </div>
            </Col>
          </Row>
          <br />
          <Table striped bordered hover>
            <thead>
              <tr>
                <th colSpan={2}>Configured Filters (Summary and Stats)</th>
              </tr>
              <tr>
                <th>Rule Id</th>
                <th>Stats</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>100</td>
              </tr>
              <tr>
                <td>2</td>
                <td>200</td>
              </tr>
              <tr>
                <td>3</td>
                <td>300</td>
              </tr>
            </tbody>
          </Table>
          <br />
          {/* <Row>
            <Col>
              <Button variant="primary" type="submit">
                Create
              </Button>
            </Col>
            <Col>
              <Button variant="danger" type="submit">
                Delete
              </Button>
            </Col>
          </Row> */}
        </div>
      );
    case "filterCriteria":
      return (
        <>
          <Row>
            <Col>
              <Form name="ruleForm">
                <Form.Group>
                  <Col>
                    <FloatingLabel
                      controlId="floatingInput"
                      label="Rule ID"
                      className="mb-3"
                    >
                      <Form.Control
                        type="text"
                        onChange={(event) =>
                          onInput(event.target.value, "ruleId")
                        }
                        name="ruleId"
                        placeholder="name@example.com"
                      />
                    </FloatingLabel>
                  </Col>
                  <Col>
                    <div key="inline-radio" className="mb-1">
                      <span className="fw-bold">Action : </span> &nbsp;
                      <Form.Check
                        inline
                        label="Permit"
                        type="radio"
                        id="permit"
                        name="stats"
                        value="permit"
                        onChange={(event) =>
                          onInput(event.target.value, "filteringMode")
                        }
                      />
                      <Form.Check
                        inline
                        label="Deny"
                        type="radio"
                        name="stats"
                        value="deny"
                        id="deny"
                        onChange={(event) =>
                          onInput(event.target.value, "filteringMode")
                        }
                      />
                    </div>
                  </Col>
                  <br />
                  <Table striped bordered hover>
                    <thead>
                      <tr>
                        <th colSpan={4}>Available Filters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>L2</td>
                        <td>
                          <Form.Label>SMAC</Form.Label>
                          <Form.Control
                            name="srcmac"
                            type="input"
                            id="srcmac"
                            onChange={(event) =>
                              availableFilterOutput(
                                event.target.value,
                                "l2",
                                "srcmac"
                              )
                            }
                          />
                        </td>
                        <td>
                          <Form.Label>DMAC</Form.Label>
                          <Form.Control
                            name="destmac"
                            type="input"
                            id="destmac"
                            onChange={(event) =>
                              availableFilterOutput(
                                event.target.value,
                                "l2",
                                "destmac"
                              )
                            }
                          />
                        </td>
                        <td>
                          <Form.Label>Ether Type</Form.Label>
                          <Form.Control
                            name="ethertype"
                            type="input"
                            id="ethertype"
                            onChange={(event) =>
                              availableFilterOutput(
                                event.target.value,
                                "l2",
                                "ethertype"
                              )
                            }
                          />
                        </td>
                      </tr>
                      <tr rowSpan={4}>
                        <td>L3</td>
                        <td colSpan={3}>
                          <tr>
                            <td>
                              <Form.Label>DIP</Form.Label>
                              <Form.Control
                                name="ipdst"
                                type="input"
                                id="ipdst"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "ipdst"
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Label>SIP</Form.Label>
                              <Form.Control
                                name="ipsrc"
                                type="input"
                                id="ipsrc"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "ipsrc"
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Label>SIP V6</Form.Label>
                              <Form.Control
                                name="srcipv6"
                                type="input"
                                id="srcipv6"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "srcipv6"
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Label>SMASK </Form.Label>
                              <Form.Control
                                name="smask"
                                type="input"
                                id="smask"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "smask"
                                  )
                                }
                              />
                            </td>
                          </tr>
                          <br />
                          <tr>
                            <td>
                              <Form.Label>DIP V6</Form.Label>
                              <Form.Control
                                name="dstipv6"
                                type="input"
                                id="dstipv6"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "dstipv6"
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Label>DMASK</Form.Label>
                              <Form.Control
                                name="dmask"
                                type="input"
                                id="dmask"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "dmask"
                                  )
                                }
                              />
                            </td>
                            <td>
                              <Form.Label>TTL</Form.Label>
                              <Form.Control
                                name="ttl"
                                type="input"
                                id="ttl"
                                onChange={(event) =>
                                  availableFilterOutput(
                                    event.target.value,
                                    "l3",
                                    "ttl"
                                  )
                                }
                              />
                            </td>
                          </tr>
                        </td>
                      </tr>
                      <tr>
                        <td>L4</td>
                        <td>
                          <Form.Label>S Port</Form.Label>
                          <Form.Control
                            name="src_l4port"
                            type="input"
                            id="src_l4port"
                            onChange={(event) =>
                              availableFilterOutput(
                                event.target.value,
                                "l4",
                                "src_l4port"
                              )
                            }
                          />
                        </td>
                        <td>
                          <Form.Label>D Port</Form.Label>
                          <Form.Control
                            name="dst_l4port"
                            type="input"
                            id="dst_l4port"
                            onChange={(event) =>
                              availableFilterOutput(
                                event.target.value,
                                "l4",
                                "dst_l4port"
                              )
                            }
                          />
                        </td>
                        <td>
                          <Form.Label>Protocol</Form.Label>
                          <Form.Control
                            name="protocol"
                            type="input"
                            id="protocol"
                            onChange={(event) =>
                              availableFilterOutput(
                                event.target.value,
                                "l4",
                                "protocol"
                              )
                            }
                          />
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                  <br />
                  <Row className="g-2">
                    <Col>
                      <div key="inline-radio" className="mb-3">
                        <span className="fw-bold">Stats : </span> &nbsp;
                        <Form.Check
                          inline
                          label="Yes"
                          type="radio"
                          id="yes"
                          name="permitDeny"
                          value="yes"
                          onChange={(event) =>
                            onInput(event.target.value, "stats")
                          }
                        />
                        <Form.Check
                          inline
                          label="No"
                          type="radio"
                          name="permitDeny"
                          value="no"
                          id="no"
                          onChange={(event) =>
                            onInput(event.target.value, "stats")
                          }
                        />
                      </div>
                    </Col>
                    <Col md>
                      <div key="inline-radio" className="mb-3">
                        <span className="fw-bold">Match All : </span> &nbsp;
                        <Form.Check
                          inline
                          label="Yes"
                          type="radio"
                          id="yes"
                          name="enableDisable"
                          value="enable"
                          onChange={(event) =>
                            onInput(event.target.value, "matchAll")
                          }
                        />
                        <Form.Check
                          inline
                          label="No"
                          type="radio"
                          name="enableDisable"
                          value="disable"
                          id="no"
                          onChange={(event) =>
                            onInput(event.target.value, "matchAll")
                          }
                        />
                      </div>
                    </Col>
                  </Row>
                  <br />
                  <div className="d-grid gap-2">
                    <Button variant="primary" size="lg"  onClick={() => configuringRule(ruleForm)}>
                      Add Rule
                    </Button>
                  </div>
                </Form.Group>
              </Form>
            </Col>
            <Col>
              <br />
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th colSpan={3}>Configured Filters</th>
                  </tr>
                  <tr>
                    <th>Rule Id</th>
                    <th>Filters</th>
                    <th>Stats</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td></td>
                    <td>100</td>
                    <td>
                      <ButtonGroup aria-label="Basic example">
                        <Button variant="primary">
                          <MdModeEditOutline />
                        </Button>
                        &nbsp;
                        <Button variant="secondary">
                          <MdDelete />
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td></td>
                    <td>200</td>
                    <td>
                      <ButtonGroup aria-label="Basic example">
                        <Button variant="primary">
                          <MdModeEditOutline />
                        </Button>
                        &nbsp;
                        <Button variant="secondary">
                          <MdDelete />
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td></td>
                    <td>300</td>
                    <td>
                      <ButtonGroup aria-label="Basic example">
                        <Button variant="primary">
                          <MdModeEditOutline />
                        </Button>
                        &nbsp;
                        <Button variant="secondary">
                          <MdDelete />
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        </>
      );
    default:
      return null;
  }
}
