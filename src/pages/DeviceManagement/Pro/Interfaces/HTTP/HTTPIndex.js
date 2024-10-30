import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HTTPConfig from './HTTPConfig';
import HTTPStats from './HTTPStats';

const HTTPIndex = () => {
    return (
        <Container fluid>
            <Row className="mt-2">
                <Col md={6}>
                    <HTTPConfig />
                </Col>
                <Col md={6}>
                    <HTTPStats />
                </Col>
            </Row>
        </Container>
    );
};

export default HTTPIndex;
