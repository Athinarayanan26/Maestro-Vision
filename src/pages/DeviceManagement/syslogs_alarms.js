import moment from "moment";
import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getAlarmsData, getsyslogData } from "../../store/TopologyLogs/action";
// import DatePicker from "react-datepicker";
// import "../../../node_modules/react-datepicker/dist/react-datepicker.css";
//react-datepicker/dist/react-datepicker.css
const SyslogyLogs_alarms = (props) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const tableHeaders = ["DATE", "SOURCEIP", "SOURCE", "MESSAGE", "PRIORITY", "PROGRAM", "HOST", "FACILITY"];
    const deviceId = useParams().id;
    const [devices, setDevices] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredLogs, setFilteredLogs] = useState([]);
    const [searchByDate, setSearchByDate] = useState("");
    const [selectedDate, setSelectedDate] = useState(null);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const handleStartDateChange = (date) => {
        setStartDate(date);
    };

    const handleEndDateChange = (date) => {
        setEndDate(date);
    };
    // const filterLogs = () => {
    //     if (!startDate || !endDate) {
    //         setFilteredLogs(SysLogData);
    //     } else {
    //         const filtered = SysLogData.filter((log) => {
    //             console.log(log)
    //             const logDate = moment(log.date, "MMM D HH:mm:ss");
    //             return logDate.isSameOrAfter(startDate) && logDate.isSameOrBefore(endDate);
    //         });

    //         setFilteredLogs(filtered);
    //     }
    // };
    const filterLogs = () => {
        if (!startDate || !endDate) {
            setFilteredLogs(SysLogData.filter(log => log.sourceip === deviceId));
        } else {
            const filtered = SysLogData.filter(log => {
                const logDate = moment(log.date, "MMM D HH:mm:ss");
                return logDate.isSameOrAfter(startDate) && logDate.isSameOrBefore(endDate) && log.sourceip === deviceId;
            });
            setFilteredLogs(filtered);
        }
    };
    console.log(deviceId);
    useEffect(() => {
        dispatch(getsyslogData());
    }, []);


    const SysLogData = useSelector((state) => {
        console.log(state.TopologyLogsData?.getSysLogData)
        return state.TopologyLogsData?.getSysLogData;
    });

    useEffect(() => {
        if (SysLogData?.length > 0) {
            setLoading(false);
            filterLogs();
        }
    }, [SysLogData, startDate, endDate]);


    return (
        <>
            <Container fluid className="mt-4 ">

                <Row className="mb-3 pb-1">
                    <Col xs={12}>
                    </Col>
                </Row>
                <Row>
                    <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                        <div className="mt-3 mt-lg-0">
                            <form action="#">
                                <Row className="g-3 mb-0 align-items-center">
                                    <div className="col-auto">
                                        <Col className="col-sm">
                                            <div className="d-flex justify-content-sm-end">
                                                <div className="search-box ms-2">
                                                    {/* <DatePicker
                                                        selected={startDate}
                                                        onChange={(date) => setStartDate(date)}
                                                        selectsStart
                                                        startDate={startDate}
                                                        endDate={endDate}
                                                        placeholderText="Start Date"
                                                        dateFormat="MMM d, yyyy"
                                                        className="form-control"
                                                    />
                                                    <DatePicker
                                                        selected={endDate}
                                                        onChange={(date) => setEndDate(date)}
                                                        selectsEnd
                                                        startDate={startDate}
                                                        endDate={endDate}
                                                        minDate={startDate}
                                                        placeholderText="End Date"
                                                        dateFormat="MMM d, yyyy"
                                                        className="form-control mt-2"
                                                    /> */}

                                                </div>
                                            </div>

                                        </Col>
                                    </div>
                                </Row>
                            </form>
                        </div>
                    </div>
                    <Col lg={12} className="mt-4">

                        <Card>

                            <div className="table-responsive table-card mb-1 mt-4">
                                <table
                                    className="table table-bordered"
                                    id="syslogtable"
                                >
                                    <thead align="center" className="table-light">
                                        <tr>
                                            {tableHeaders.map((header) => (
                                                <th key={header}>{header}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    {loading ? (
                                        <td colSpan={8}>
                                            <Loader />
                                        </td>
                                    ) : (
                                        <tbody className="list form-check-all">
                                            {filteredLogs.map((log, index) => (
                                                <tr key={index} className="hover-effect">

                                                    <td align="center">{log?.date}</td>
                                                    <td align="center">{log?.sourceip}</td>
                                                    <td align="center">{log?.source}</td>
                                                    <td align="center">{log?.message}</td>
                                                    <td align="center">{log?.priority}</td>
                                                    <td align="center">{log?.program}</td>
                                                    <td align="center">{log?.host}</td>
                                                    <td align="center">{log?.facility}</td>
                                                </tr>
                                            ))
                                            }
                                        </tbody>
                                    )}
                                </table>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default SyslogyLogs_alarms;
