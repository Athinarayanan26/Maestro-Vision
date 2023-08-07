import moment from "moment";
import { React, useEffect, useState } from "react";
import Loader from "../../Components/Common/Loader";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Row, Container, Col, Pagination } from "react-bootstrap";
import { postalarmeventdata } from "../../store/TopologyLogs/action";
import { AiOutlineClear } from "react-icons/ai";
import { TbHttpDelete } from "react-icons/tb";
import { FcDeleteDatabase } from "react-icons/fc";
import { TfiReload } from "react-icons/tfi";
import axios from "axios";
import { isEmpty } from "lodash";
import {
    UncontrolledTooltip,
    Tooltip
} from "reactstrap";
const SyslogyLogs_alarms = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const tableHeaders = [
        "COMPONENT",
        "STATUS",
        "SEVERITY",
        "FIRSTEVENT",
        "LASTEVENT",
        "VALUE",
        "ACTION"
    ];
    const deviceId = useParams().id;
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredLogs, setFilteredLogs] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [logsPerPage, setLogsPerPage] = useState(50);
    const [sortOrder, setSortOrder] = useState("asc");
    const [sortColumn, setSortColumn] = useState(null);
    const toggleSortOrder = () => {
        setSortOrder((prevSortOrder) => (prevSortOrder === "asc" ? "desc" : "asc"));
    };


    const filterLogs = () => {
        if (!SysLogData || !Array.isArray(SysLogData)) {
            setFilteredLogs([]);
            return;
        } else {
            const filtered = SysLogData.filter((log) => {
                const logString = `${log.name}`.toLowerCase();
                const query = searchQuery.toLowerCase();
                return logString.includes(query);
            });
            setFilteredLogs(filtered);
        }
    };
    const sortLogs = (column) => {
        const sortedLogs = [...filteredLogs];
        sortedLogs.sort((a, b) => {
            const valueA = a[column]?.toString().toLowerCase() || "";
            const valueB = b[column]?.toString().toLowerCase() || "";

            if (sortOrder === "asc") {
                return valueA.localeCompare(valueB);
            } else {
                return valueB.localeCompare(valueA);
            }
        });

        setSortColumn(column);
        setSortOrder((prevSortOrder) => (prevSortOrder === "asc" ? "desc" : "asc"));
        setFilteredLogs(sortedLogs);
    };
    const fetchData = () => {
        const url = 'http://localhost:8081/alarm/events';
        const requestBody = {
            pageNo: currentPage,
            pageSize: 10,
            deviceId: deviceId
        };

        setLoading(true); // Set loading to true before making the request

        axios.post(url, requestBody)
            .then((response) => {
                console.log(response)
                setFilteredLogs(response || []);
                setTotalCount(response?.totalPages || 0);
                setLoading(false); // Set loading to false after receiving the response
            })
            .catch((error) => {
                console.error('Error fetching rules:', error);
                setLoading(false); // Set loading to false in case of an error
            });
    };
    const AlarmsData = useSelector((state) => {
        console.log(state)
        return state.TopologyLogsData?.postalarmsdata;
    });

    useEffect(() => {
        fetchData();
    }, [searchQuery, currentPage]);


    const SysLogData = filteredLogs;
    console.log(SysLogData)
    useEffect(() => {

    }, [SysLogData, searchQuery]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const handlePagination = (pageNumber) => {
        console.log(pageNumber)
        setCurrentPage(pageNumber);
    };

    const handlePreviousPage = () => {
        setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
    };
    const DeleteAllAlarm = (deviceId, name) => {
        const requestBody = {
            deviceId: deviceId,
        };

        axios.delete("http://localhost:8081/alarm/events", { data: requestBody })
            .then((response) => {
                console.log("DELETE request successful:", response.data);
                fetchData();
                // Handle the success response if needed
            })
            .catch((error) => {
                console.error("DELETE request failed:", error);
                // Handle the error response if needed
            });
    };
    // const DeleteParticularAlarm = (deviceId, name) => {
    //     const requestBody = {
    //         deviceId: deviceId,
    //         name: name,
    //     };

    //     axios.delete("http://localhost:8081/alarm/events", { data: requestBody })
    //         .then((response) => {
    //             console.log("DELETE request successful:", response.data);
    //             fetchData();
    //             // Handle the success response if needed
    //         })
    //         .catch((error) => {
    //             console.error("DELETE request failed:", error);
    //             // Handle the error response if needed
    //         });
    // };
    const totalPages = Math.ceil(totalCount / 10);

    const DeleteParticularAlarm = async (deviceId) => {
        dispatch(postalarmeventdata(deviceId));
    };

    const PostAlarmEvents = async (pageNo) => {
        dispatch(postalarmeventdata(pageNo));
    };

    const currentLogs = filteredLogs.filter((log) => log.deviceId === deviceId);
    console.log(currentLogs)

    const { user } = useSelector(state => ({
        user: state.Profile.user,
        success: state.Profile.success,
        error: state.Profile.error
    }));

    useEffect(() => {
        if (sessionStorage.getItem("authUser")) {
            const obj = JSON.parse(sessionStorage.getItem("authUser"));

            if (!isEmpty(user)) {
                obj.data.username = user.username;
                sessionStorage.removeItem("authUser");
                sessionStorage.setItem("authUser", JSON.stringify(obj));
            }
        }
    }, [user]);
    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));


    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username
    const currentUser = usersDataList.find((user) => user.username === sessionUsername);
    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");

    return (
        <>
            <Container fluid className="mt-4">
                <Row>
                    <Col lg={12} className="mt-4">
                        <div className="d-flex justify-content-between align-items-center w-100">
                            <div className="search-box ms-2 me-2">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search by Keyword"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <i className="ri-search-line search-icon"></i>

                                {searchQuery && (
                                    <AiOutlineClear
                                        style={{
                                            cursor: "pointer",
                                            position: "absolute",
                                            top: "50%",
                                            right: "10px",
                                            transform: "translateY(-50%)",
                                            color: "gray",
                                        }}
                                        onClick={() => setSearchQuery("")}
                                    />
                                )}
                            </div>
                            <div className="d-flex gap-2">
                                <div className="d-flex">
                                    <button
                                        id="refresh-alarms"
                                        className="btn btn-sm btn-success open-item-btn"
                                        style={{ width: "auto", minWidth: "100px", marginRight: "10px" }}
                                        onClick={() => PostAlarmEvents({
                                            pageNo: 1,
                                            pageSize: 10
                                        })}
                                    >
                                        < TfiReload style={{
                                            color: "white",
                                            width: 20,
                                            height: 20,
                                        }} />
                                    </button>
                                    <UncontrolledTooltip
                                        placement="bottom"
                                        target="refresh-alarms"
                                    >
                                        Refreash Alarms Data of This Devices
                                    </UncontrolledTooltip>
                                </div>
                                {isAdmin && (
                                    <div className="d-flex">
                                        <button
                                            id="delete-alarms"
                                            className="btn btn-sm btn-danger open-item-btn"
                                            style={{ width: "auto", minWidth: "100px", marginRight: "10px" }}
                                            onClick={() => DeleteAllAlarm(deviceId)}
                                        >
                                            <FcDeleteDatabase style={{
                                                color: "white",
                                                width: 20,
                                                height: 20,
                                            }} />
                                        </button>
                                        <UncontrolledTooltip
                                            placement="bottom"
                                            target="delete-alarms"
                                        >
                                            Delete Alarms Data of All Devices
                                        </UncontrolledTooltip>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="d-flex align-items-lg-center flex-lg-row flex-column">
                            <div className="d-flex justify-content-sm-end">

                            </div>
                        </div>
                        <div className="table-responsive table-card mb-1 mt-4">
                            <table className="table table-bordered" id="syslogtable">
                                <thead align="center" className="table-light">
                                    <tr>
                                        {tableHeaders.map((header) => (
                                            <th key={header} onClick={() => sortLogs(header)}>
                                                {header}
                                                {header === sortColumn && (
                                                    <span className="d-flex flex-column">
                                                        <i className={`bi bi-caret-up-fill ${sortOrder === "asc" ? "text-primary" : ""}`}></i>
                                                        <i className={`bi bi-caret-down-fill ${sortOrder === "desc" ? "text-primary" : ""}`}></i>
                                                    </span>
                                                )}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                {loading ? (
                                    <td colSpan={8}>
                                        <Loader />
                                    </td>
                                ) : (
                                    <tbody className="list form-check-all">
                                        {currentLogs.map((log, index) => {
                                            return (
                                                <tr key={index} className="hover-effect">
                                                    <td align="center">{log.name}</td>
                                                    <td align="center">
                                                        <span
                                                            className={`badge ${log.currentStatus.toLowerCase() === "on" ? "bg-success" : "bg-danger"}`}
                                                        >
                                                            {log.currentStatus}
                                                        </span>

                                                    </td>
                                                    <td align="center">
                                                        <span
                                                            className={`badge ${log.severity.toLowerCase() === "warning" ? "bg-warning" : "bg-success"}`}
                                                        >
                                                            {log.severity}
                                                        </span>

                                                    </td>
                                                    <td align="center">{moment(log.firstEvent).format("YYYY-MM-DD HH:mm:ss")}</td>
                                                    <td align="center">{log.lastEvent ? moment(log.lastEvent).format("YYYY-MM-DD HH:mm:ss") : "N/A"}</td>

                                                    <td align="center">{log.value}</td>
                                                    {isAdmin && (
                                                        <td className="d-flex justify-content-around align-items-center">
                                                            <div className="remove" style={{ marginLeft: '10px', marginRight: '10px' }}>
                                                                <button
                                                                    id="delete_particular_alarm"
                                                                    className="btn btn-sm btn-danger remove-item-btn"
                                                                    data-bs-toggle="modal"
                                                                    data-bs-target="#deleteRecordModal"
                                                                    onClick={() => DeleteParticularAlarm({ deviceId: log.deviceId, name: log.name })}
                                                                >
                                                                    Del
                                                                </button>
                                                                <UncontrolledTooltip
                                                                    placement="bottom"
                                                                    target="delete_particular_alarm"
                                                                >
                                                                    Delete This Alarm
                                                                </UncontrolledTooltip>
                                                            </div>
                                                        </td>
                                                    )}
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                )}
                            </table>
                        </div>
                        <div className="d-flex justify-content-end">
                            <Pagination>
                                <Pagination.Prev onClick={handlePreviousPage} disabled={currentPage === 1} >Previous</Pagination.Prev>
                                {Array.from({ length: totalPages }).map((_, index) => (
                                    <Pagination.Item
                                        key={index}
                                        active={currentPage === index + 1}
                                        onClick={() => handlePagination(index + 1)}
                                    >
                                        {index + 1}
                                    </Pagination.Item>
                                ))}
                                <Pagination.Next onClick={handleNextPage} disabled={currentPage === totalPages} >Next</Pagination.Next>
                            </Pagination>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default SyslogyLogs_alarms;
