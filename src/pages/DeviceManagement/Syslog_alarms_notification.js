import moment from "moment";
import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Card, Col } from "react-bootstrap";
import { getAlarmsData, getsyslogData } from "../../store/TopologyLogs/action";
// import DatePicker from "react-datepicker";
// import "../../../node_modules/react-datepicker/dist/react-datepicker.css";
import syslogsampledata from "../DashboardTopology/sample-logs.json";
import Flatpickr from "react-flatpickr";
const SyslogyLogs_alarms_notification = (props) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const tableHeaders = ["DATE", "SOURCEIP", "SOURCE", "PRIORITY", "PROGRAM", "HOST", "FACILITY", "MESSAGE"];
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

    const filterLogs = () => {
        if (!SysLogData || !Array.isArray(SysLogData)) {
            setFilteredLogs([]); // Set filtered logs as an empty array
            return;
        } else {
            const filtered = SysLogData.filter((log) => {
                const logString = `${log.date} ${log.sourceip} ${log.source} ${log.program} ${log.host} ${log.facility} ${log.message}`.toLowerCase();
                const query = searchQuery.toLowerCase();
                const logDate = moment(log.date, "MMM D HH:mm:ss");

                // Check if log matches search query
                const matchesQuery = logString.includes(query);

                // Check if log matches deviceId for SOURCEIP
                const matchesDeviceId = log.sourceip === deviceId;

                // Customize the filtering logic based on your requirements
                if (startDate === null || endDate === null) {
                    return (searchQuery === "" || matchesQuery);
                } else {
                    // Check if log falls within the selected date range
                    const isWithinRange = logDate.isBetween(startDate, endDate, null, "[]");
                    return (searchQuery === "" || matchesQuery) && isWithinRange;
                }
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
            filterLogs(); // Apply initial filtering
        }
    }, [SysLogData, searchQuery, startDate, endDate]);

    return (
        <>
            <Container fluid className="mt-4 ">
                <Row className="mb-3 pb-1">
                    <Col xs={12}>
                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                            <div className="mt-3 mt-lg-0">
                                <form action="#">
                                    <Row className="g-3 mb-0 align-items-center">
                                        <div className="col-auto">
                                            <Col className="col-sm">
                                                <div className="d-flex justify-content-sm-end">
                                                    <div className="search-box ms-2">
                                                        <input

                                                            className="form-control search"
                                                        />
                                                        ;
                                                    </div>
                                                </div>

                                            </Col>
                                        </div>
                                    </Row>
                                </form>
                            </div>
                        </div>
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
                                                    <Flatpickr
                                                        className="form-control"
                                                        placeholder="Search by Date"
                                                        options={{
                                                            mode: 'range',
                                                            dateFormat: 'M j H:i:S',
                                                            enableTime: true,
                                                            time_24hr: true,
                                                        }}
                                                        value={[startDate, endDate]}
                                                        onChange={(date) => {
                                                            if (date.length === 2) {
                                                                setStartDate(date[0]);
                                                                setEndDate(date[1]);
                                                            } else if (date.length === 1 && startDate !== null) {
                                                                // Preserve the start date if only the end date is cleared
                                                                setEndDate(null);
                                                            } else {
                                                                // Clear both start and end dates
                                                                setStartDate(null);
                                                                setEndDate(null);
                                                            }
                                                        }}
                                                    />
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Search by Keyword"
                                                        value={searchQuery}
                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                    />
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
                                                    <td align="center">{log?.priority}</td>
                                                    <td align="center">{log?.program}</td>
                                                    <td align="center">{log?.host}</td>
                                                    <td align="center">{log?.facility}</td>
                                                    <td align="center">{log?.message}</td>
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

export default SyslogyLogs_alarms_notification;
