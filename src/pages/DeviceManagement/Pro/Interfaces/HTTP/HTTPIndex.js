import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HTTPConfig from './HTTPConfig';
import HTTPStats from './HTTPStats';
const HTTPIndex = () => {
    return (
        <Container fluid>
            <Row className="mb-4 mt-2">
                <Col>
                    <HTTPConfig />
                </Col>
            </Row>
            <Row>
                <Col>
                    <HTTPStats />
                </Col>
            </Row>
        </Container>
    );
};

export default HTTPIndex;
