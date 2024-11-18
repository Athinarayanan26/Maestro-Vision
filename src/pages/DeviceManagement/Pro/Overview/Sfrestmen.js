import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Row, Col, Table } from 'reactstrap';
import { DOMAIN, PORT_8081, PROTOCOL } from "../../../../helpers/url_helper";
import { useParams } from 'react-router-dom';
import NoDataFound from "../NoData";
import Loader from "../../../../Components/Common/Loader";

const Sfrestmen = () => {
    const [sfrestmenData, setSfrestmenData] = useState(null);
    const [loading, setLoading] = useState(true);
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        setLoading(true);
        axios.post(`${PROTOCOL}://${DOMAIN}:${PORT_8081}/advance/system/sfrestmem`, {
            deviceId: deviceIpAddress
        })
        .then(response => {
            setSfrestmenData(response);
            setLoading(false);
        })
        .catch(error => {
            console.error("Error fetching sfrestmen data:", error);
            setLoading(false);
        });
    }, [deviceIpAddress]);

    if (loading) {
        return <Loader />;
    }

    if (!sfrestmenData || Object.keys(sfrestmenData).length === 0) {
        return <NoDataFound />;
    }

    return (
        <Row className='mt-2'>
            <Col>
                <div className="table-responsive">
                    <Table bordered>
                        <tbody>
                            {Object.entries(sfrestmenData).map(([key, value]) => (
                                <tr key={key}>
                                    <td>{key}</td>
                                    <td style={{wordWrap: 'break-word', maxWidth: '200px'}}>
                                        {typeof value === 'object' ? JSON.stringify(value) : value}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </Col>
        </Row>
    );
};

export default Sfrestmen;
