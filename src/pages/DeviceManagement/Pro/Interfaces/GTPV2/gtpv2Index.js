import React, { useState } from 'react'
import GTPV2 from './gtpv2Config'
import GTPV2Stats from './gtpv2Stats'
import { Row, Col, Form, Button } from 'react-bootstrap'

const GTPV2Index = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleClearCounters = () => {
    // This function will be passed to GTPV2Stats
    console.log('Clear counters clicked')
  }

  return (
    <React.Fragment>
      <Row className="mb-3">
        <Col xs={12} md={3}>
          <Form.Control
            type="text"
            placeholder="Search statistics..."
            value={searchTerm}
            onChange={handleSearch}
            onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
          />
        </Col>
        <Col xs={12} md={2}>
          <Button onClick={handleClearCounters}>Clear Counters</Button>
        </Col>
        <Col xs={12} md={7}>
          <GTPV2 />
        </Col>
      </Row>
      <Row>
        <Col xs={12}>
          <GTPV2Stats searchTerm={searchTerm} onClearStats={handleClearCounters} />
        </Col>
      </Row>
    </React.Fragment>
  )
}

export default GTPV2Index
