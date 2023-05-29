


import moment from "moment";
import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { SplineAreaChart } from "../Charts/AreaCharts";
import { BasicLineCharts } from "../Charts/LineCharts";
import { CardHeader, Table } from "reactstrap";
import Select from 'react-select';




function OpticalMonitoringPiu() {
    const PiuName = ["Piu 1", "Piu 2", "Piu 3", "Piu 4", "Piu 5", "Piu 6", "Piu 7", "Piu 8"]

    const tableData = [{
        'Name': 'piu 1',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 2',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 3',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 4',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 5',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 6',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 7',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    },
    {
        'Name': 'piu 8',
        'Vendor Name': 'LUMENTUM',
        'Vendor Part Number': 'TRB200DAA-01',
        'Vendor Serial Number': 'VCD20260054',
        'Firmware Version': '1.7',
        'Operational Status': 'Ready',
        'Temperature': '34.945312',
        'Power': '3.324',
        'No of Host Interfaces': '2',
        'No of Network Interfaces': '1',
        'libtai-version': 'ec-lumentum-20230428.c2d6082'
    }];


    const [selectedHeaders, setSelectedHeaders] = useState(["Name", "Operational Status"]);
    const tableHeaders = ["Name", "Vendor Name", "Vendor Part Number", "Vendor Serial Number", "Firmware Version", "Operational Status", "Temperature", "Power", "No of Host Interfaces", "No of Network Interfaces", "libtai-version"];

    const handleHeaderSelection = (selectedOptions) => {
        const selectedHeaderValues = selectedOptions.map(option => option.value);
        setSelectedHeaders(selectedHeaderValues);
    };

    const dropdownOptions = tableHeaders.map(header => ({
        value: header,
        label: header
    }));







    return (
        <Container fluid>

            <Row>
                <Row>
                    <div className="dropdown-container">
                        <label htmlFor="headerDropdown" className="dropdown-label">Select PIU Parameter</label>
                        <Select
                            id="headerDropdown"
                            options={dropdownOptions}
                            isMulti
                            onChange={handleHeaderSelection}
                            value={dropdownOptions.filter(option => selectedHeaders.includes(option.value))}
                            className="dropdown-select"
                        />
                    </div>
                </Row>
                <Col lg={12}>
                    <div className="table-responsive">
                        <div>


                            <Table className="table-striped table-nowrap align-middle mb-0">
                                <thead>
                                    <tr>
                                        {selectedHeaders.map((header, index
                                        ) => (
                                            <th key={index}>{header}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableData.map((rowData, rowIndex) => (
                                        <tr key={rowIndex}>
                                            {selectedHeaders.map((header, columnIndex) => (
                                                <td key={columnIndex}>{rowData[header]}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>

                            </Table>

                        </div>
                    </div>


                </Col>

            </Row>
        </Container>




    )
}

export default OpticalMonitoringPiu;