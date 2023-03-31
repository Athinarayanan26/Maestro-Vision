import { React, useState } from 'react';
import { Form, Button, FloatingLabel, Row, Col, Table, ButtonGroup } from 'react-bootstrap';
import { MdModeEditOutline, MdDelete } from 'react-icons/md'

export default function FilterPopup({ sectionName }) {

    const [key, setKey] = useState(sectionName);

    // function navToFilterCriteria() {
    //     console.log('Come In');
    //     setKey('filterCriteria')
    // }
    switch (key) {
        case "general":
            return (
                <div>
                    <Row className="g-2">
                        <Col md>
                            <FloatingLabel
                                controlId="floatingInput"
                                label="Name"
                                className="mb-3"
                            >
                                <Form.Control type="text" placeholder="name@example.com" />
                            </FloatingLabel>
                        </Col>
                        <Col md>
                            <FloatingLabel controlId="floatingPassword" label="ID">
                                <Form.Control type="text" placeholder="Password" />
                            </FloatingLabel>
                        </Col>
                    </ Row>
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
                    <Row>
                        <Col>
                            <Button variant="primary" type="submit">
                                Next
                            </Button>
                        </Col>
                        <Col>
                            <Button variant="danger" type="submit">
                                Delete
                            </Button>
                        </Col>
                    </Row>


                </div>
            )
        case "filterCriteria":
            return (<>
                <Row >
                    <Col>
                        <Col md>
                            <FloatingLabel
                                controlId="floatingInput"
                                label="Rule ID"
                                className="mb-3"
                            >
                                <Form.Control type="text" placeholder="name@example.com" />
                            </FloatingLabel>
                        </Col>
                        <Col md>
                            <span>Filtering Mode : </span> &nbsp;
                            <ButtonGroup aria-label="Basic example">
                                <Button variant="primary">Permit</Button>
                                &nbsp;
                                <Button variant="secondary">Deny</Button>
                            </ButtonGroup>
                        </Col>
                        <br />
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th colSpan={5}>Available Filters</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>L2</td>
                                    <td>
                                        <Button variant="outline-secondary"> SMAC
                                        </Button>
                                    </td>
                                    <td><Button variant="outline-secondary"> DMAC
                                    </Button></td>
                                    <td><Button variant="outline-secondary"> VLAN
                                    </Button></td>
                                    <td><Button variant="outline-secondary"> Ethertype
                                    </Button></td>
                                </tr>
                                <tr>
                                    <td>L3</td>
                                    <td><Button variant="outline-secondary"> DIP
                                    </Button></td>
                                    <td><Button variant="outline-secondary"> SIP
                                    </Button></td>
                                    <td><Button variant="outline-secondary"> IP proto
                                    </Button></td>
                                    <td><Button variant="outline-secondary"> TTL
                                    </Button></td>
                                </tr>
                                <tr>
                                    <td>L4</td>
                                    <td>
                                        <Button variant="outline-secondary"> S port
                                        </Button>
                                    </td>
                                    <td>
                                        <Button variant="outline-secondary"> D port
                                        </Button>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                        <br />
                        <Row className="g-2">
                            <Col md>
                                <span>Stats : </span> &nbsp;
                                <ButtonGroup aria-label="Basic example">
                                    <Button variant="primary">Yes</Button>
                                    &nbsp;
                                    <Button variant="secondary">No</Button>
                                </ButtonGroup>
                            </Col>
                        </ Row>
                        <br />
                        <div className="d-grid gap-2">
                            <Button variant="primary" size="lg">
                                Add Rule
                            </Button>
                        </div>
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
                                            <Button variant="primary"><MdModeEditOutline /></Button>
                                            &nbsp;
                                            <Button variant="secondary"><MdDelete /></Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td></td>
                                    <td>200</td>
                                    <td>
                                        <ButtonGroup aria-label="Basic example">
                                            <Button variant="primary"><MdModeEditOutline /></Button>
                                            &nbsp;
                                            <Button variant="secondary"><MdDelete /></Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                                <tr>
                                    <td>3</td>
                                    <td></td>
                                    <td>300</td>
                                    <td>
                                        <ButtonGroup aria-label="Basic example">
                                            <Button variant="primary"><MdModeEditOutline /></Button>
                                            &nbsp;
                                            <Button variant="secondary"><MdDelete /></Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                        <button variant="primary" onClick={() => console.log('Inside....')}>
                            Next
                        </button>
                    </Col>
                </ Row>
            </>);
        default:
            return null;
    }
}
