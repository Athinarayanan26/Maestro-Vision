import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { deleteRuleData, getOneRuleData, getRuleData } from '../../../store/actions';
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import Pagination from 'react-bootstrap/Pagination';
import { isEmpty } from "lodash";


const FilterCriteriaTable = (props) => {
    console.log("props", props)

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [getRule_red, setgetRule_red] = useState();
    const [getOneRule_red, setOnegetRule_red] = useState();
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const ruleSuccess = useSelector((state) => state?.PacketProker_reducer?.setRule_red);
    const DeleteRule = useSelector((state) => state?.PacketProker_reducer?.delRule_red);




    const [ruleIdSortDirection, setRuleIdSortDirection] = useState('ASC');
    const [statsSortDirection, setStatsSortDirection] = useState('ASC');


    // API call function
    const fetchRuleData = (sortDirection, column) => {

        console.log("sortDirection", column)
        const url = 'http://localhost:8081/packet-broker/rule/list';
        const requestBody = {
            mapId: props?.mapId,
            deviceId: deviceIpAddress,
            pageNo: currentPage,
            pageSize: 10,
            sortBy: column === undefined ? "ruleId" : column,
            sortOrder: sortDirection === undefined ? "ASC" : sortDirection
        };

        axios.post(url, requestBody)
            .then((response) => {
                setgetRule_red(response?.ruleResponseListDTO);
                setTotalCount(response?.totalSize);
            })
            .catch((error) => {
                console.error('Error fetching rules:', error);
            });
    };


    useEffect(() => {
        fetchRuleData();
    }, [props?.mapId, currentPage, deviceIpAddress], ruleIdSortDirection, statsSortDirection);

    // ... (rest of the component code)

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
    const handlePagination = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const handlePreviousPage = () => {
        setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
    };


    const totalPages = Math.ceil(totalCount / 10);

    const handleSort = (column) => {
        if (column === 'ruleId') {
            setRuleIdSortDirection(ruleIdSortDirection === 'ASC' ? 'DESC' : 'ASC');
            fetchRuleData(ruleIdSortDirection, column);
        } else if (column === 'counters') {
            setStatsSortDirection(statsSortDirection === 'ASC' ? 'DESC' : 'ASC');
            fetchRuleData(statsSortDirection, column);
        }
    };

    var rulesList;
    if (getRule_red != []) {
        rulesList = getRule_red;
    }
    var configFilter = [];
    var mapidconfig;

    if (rulesList && rulesList != undefined) {
        Object.keys(rulesList).map((key) => {
            mapidconfig = rulesList[key];
            var insertArr = [];
            var filtersArr = [];
            var ruleIdArr = [];
            var statsArr = [];
            Object.keys(rulesList[key]).map((keys) => {
                if (keys == "ruleId") {
                    ruleIdArr.push(rulesList[key][keys]);
                } else if (keys == "counters") {
                    statsArr.push(rulesList[key][keys] === null ? "0" : rulesList[key][keys]);
                } else if (keys != "counters") {
                    let result1 = [];
                    result1 = [rulesList[key]].map(
                        ({ ruleId, counters, ...rest }) => ({ ...rest })
                    );
                    // if(rulesList[key] != null)
                    filtersArr.push(JSON.stringify(result1));
                }
            });
            configFilter?.push([
                ...insertArr,
                ruleIdArr,
                statsArr,
                JSON.stringify(JSON.parse(filtersArr[0])[0]),
            ]);
            insertArr = [];
        });
    }

    const onEditRules = async (id) => {
        console.log("id", id)
        let mapID = props?.mapId
        await dispatch(
            getOneRuleData({
                mapId: mapID,
                ruleId: id.toString(),
                deviceId: deviceIpAddress,
            })
        );
        mapID = null;
        setOnegetRule_red(getOneRule)
    };
    const getOneRule = useSelector((state) => state?.PacketProker_reducer?.getOneRule_red);

    props.onGetOneRuleData(getOneRule_red);

    const deleteRule = (ruleid) => {

        let ruleDataForDelete = {
            mapId: props?.mapId,
            ruleId: ruleid.toString(),
            deviceId: deviceIpAddress,
        };

        dispatch(deleteRuleData(ruleDataForDelete));
    };

    const { usersDataList } = useSelector((state) => ({
        usersDataList: state.Users.usersDataList,
    }));


    const sessionstoragedata = JSON.parse(sessionStorage.getItem("authUser"));
    const sessionUsername = sessionstoragedata.username
    const currentUser = usersDataList.find((user) => user.username === sessionUsername);
    const isAdmin = currentUser && currentUser.roles.includes("ROLE_ADMIN");


    return (
        <>
            <div className="search-box-container d-flex justify-content-start">
                <input
                    type="text"
                    className="search-box"
                    placeholder=" Search by Rule Id"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            {configFilter && (
                <>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('ruleId', ruleIdSortDirection)} style={{ width: '8%' }}>
                                    <div className="sortable-header">
                                        Rule Id
                                        <span className={`sort-icon ${ruleIdSortDirection === 'ASC' ? 'asc' : 'desc'}`}>
                                            {ruleIdSortDirection === 'ASC' ? '▲' : '▼'}
                                        </span>
                                    </div>
                                </th>
                                <th onClick={() => handleSort('counters', statsSortDirection)}> <div className="sortable-header">
                                    Stats
                                    <span className={`sort-icon ${statsSortDirection === 'ASC' ? 'asc' : 'desc'}`}>
                                        {statsSortDirection === 'ASC' ? '▲' : '▼'}
                                    </span>
                                </div>
                                </th>
                                <th>Filters</th>
                                <>
                                    {isAdmin && (<th>Actions</th>)}
                                </>
                            </tr>
                        </thead>
                        <tbody>
                            {configFilter.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    <td>{row[0]}</td>
                                    <td>
                                        {row[1] === null ? (
                                            '0'
                                        ) : (
                                            <a href="/#">{row[1]}</a>
                                        )}
                                    </td>
                                    <td>
                                        <div className="d-flex flex-row align-items-center justify-content-between overflow-auto">
                                            <div>
                                                {(() => {
                                                    try {
                                                        const parsedData = JSON.parse(row[2]);

                                                        return Object.keys(parsedData).map((d, index) => (

                                                            <React.Fragment key={index}>
                                                                {parsedData[d] !== null && (
                                                                    <>
                                                                        <span className="fw-bold">{d.toUpperCase()}</span> :{' '}
                                                                        <span>{parsedData[d]}</span>,{' '}
                                                                    </>
                                                                )}
                                                            </React.Fragment>
                                                        ));
                                                    } catch (error) {
                                                        return ''; // Return empty string or some fallback value when JSON parsing fails
                                                    }
                                                })()}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="d-flex justify-content-around align-items-center">
                                        <div className="edit">
                                            <button
                                                className="btn btn-sm btn-success edit-item-btn"
                                                onClick={() => {
                                                    console.log(row[0]);
                                                    onEditRules(row[0]);
                                                }}
                                                data-bs-toggle="modal"
                                                data-bs-target="#showModal"
                                            >
                                                Edit
                                            </button>
                                        </div>
                                        <div className="remove" style={{ marginLeft: '10px', marginRight: '10px' }}>
                                            <button

                                                className="btn btn-sm btn-danger remove-item-btn"
                                                onClick={() => deleteRule(row[0])
                                                }
                                                data-bs-toggle="modal"
                                                data-bs-target="#deleteRecordModal"
                                            >
                                                Del
                                            </button>
                                        </div>
                                        <>
                                            {isAdmin && (
                                                <div className="edit">
                                                    <button
                                                        className="btn btn-sm btn-success edit-item-btn"
                                                        onClick={() => {
                                                            console.log(row[0]);
                                                            onEditRules(row[0]);
                                                        }}
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#showModal"
                                                    >
                                                        Edit
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                        <>
                                            {isAdmin && (
                                                <div className="remove" style={{ marginLeft: '10px', marginRight: '10px' }}>
                                                    <button
                                                        className="btn btn-sm btn-danger remove-item-btn"
                                                        onClick={() => deleteRule(row[0])}
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#deleteRecordModal"
                                                    >
                                                        Del
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </Table>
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
                </>
            )}
        </>
    );
};
export default FilterCriteriaTable;
