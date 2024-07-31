import React from 'react';
import { Card, CardBody, CardHeader, Col, Container, Row, Button } from 'reactstrap';
import { Link } from 'react-router-dom';
import { ListGroup, ListGroupItem } from 'reactstrap';

const SiteMap = () => {
    return (
        <div>
            <div style={{marginTop: '65px'}}>
                    <Row>
                        <Col >
                            <CardBody>
                                <ListGroup>
                                    <ListGroupItem tag="button" className="list-group-item-action">
                                        <ListGroup>
                                            <ListGroupItem tag="button" className="list-group-item-action"> <ul className="administration">
                                                <ul >
                                                    <li>
                                                        <Link to="#" className="fw-semibold">
                                                            <span>RuleID : 1</span>
                                                        </Link>

                                                        <ul >
                                                            <li>
                                                                <Link to="#" className="fw-semibold"><span>Stats</span>
                                                                </Link>
                                                            </li>

                                                            <li >
                                                                <Link to="#" className="fw-semibold">
                                                                    <span>Action
                                                                    </span>
                                                                </Link>
                                                                <ul>
                                                                    <li>
                                                                        <Link to="#">
                                                                            <span>Sign
                                                                        Up</span></Link></li>
                                                                    <li><Link
                                                                        to="#"><span>Login</span></Link>
                                                                    </li>
                                                                    <li><Link to="#"><span>Profile
                                                                        Settings</span></Link></li>
                                                                    <li><Link to="#"><span>Modify
                                                                        Reservation</span></Link></li>
                                                                    <li><Link to="#"><span>Cancel
                                                                        Reservation</span></Link></li>
                                                                    <li><Link to="#"><span>Write
                                                                        Reviews</span></Link></li>
                                                                </ul>
                                                            </li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </ul></ListGroupItem>
                                        </ListGroup>
                                    </ListGroupItem>
                                </ListGroup>
                            </CardBody>
                        </Col>
                    </Row>
            </div>
        </div>
    );
};

export default SiteMap;

