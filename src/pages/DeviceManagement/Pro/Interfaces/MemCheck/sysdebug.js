import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Table } from "reactstrap";
import Loader from "../../../../../Components/Common/Loader";
import { GET_SYSTEM_DEBUG_DATA } from "../../../../../helpers/url_helper";
import NoDataFound from "../../NoData";

const SysDebug = () => {
    const [debugData, setDebugData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { id: deviceId } = useParams();

    const fetchDebugData = async () => {
        try {
            const response = await axios.post(GET_SYSTEM_DEBUG_DATA, {
                deviceId: deviceId
            });
            setDebugData(response);
        } catch (error) {
            console.error("Error fetching system debug data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDebugData();
    }, [deviceId]);

    if (isLoading) {
        return <Loader />;
    }

    if (!debugData || Object.keys(debugData).length === 0) {
        return <NoDataFound />;
    }

    return (
        <React.Fragment>
            <Table bordered hover responsive>
                <tbody>
                    {Object.entries(debugData).sort((a, b) => a[0].localeCompare(b[0])).map(([key, value], index) => (
                        <tr key={index}>
                            <td style={{ textAlign: "center" }}>{key}</td>
                            <td style={{ textAlign: "center" }}>{value === null ? "" : value}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </React.Fragment>
    );
};

export default SysDebug;
