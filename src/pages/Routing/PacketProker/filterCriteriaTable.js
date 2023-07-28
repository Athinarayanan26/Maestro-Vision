import React, { useEffect, useState } from 'react';


import { Grid, _ } from "gridjs-react";
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { deleteRuleData, getOneRuleData, getRuleData } from '../../../store/actions';
import axios from 'axios';

const FilterCriteriaTable = (props) => {

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [getRule_red, setgetRule_red] = useState();
    const [getOneRule_red, setOnegetRule_red] = useState();

    const ruleSuccess = useSelector((state) => state?.PacketProker_reducer?.setRule_red);
    const DeleteRule = useSelector((state) => state?.PacketProker_reducer?.delRule_red);



    // const getRule_red = useSelector(
    //     (state) => state?.PacketProker_reducer?.getRule_red
    // );
    // useEffect(() => {
    //     dispatch(
    //         getRuleData({
    //             mapId: props?.mapId,
    //             deviceId: deviceIpAddress,
    //         })
    //     )

    // }, [ruleSuccess]);

    useEffect(() => {
        const url = 'http://localhost:8081/packet-broker/rule/list';
        const requestBody = {
            mapId: props?.mapId,
            deviceId: deviceIpAddress
        };

        axios.post(url, requestBody)
            .then((response) => {


                setgetRule_red(response)
            })
            .catch((error) => {
                // Handle errors
                console.error('Error fetching rules:', error);
            });
    }, [props?.mapId,ruleSuccess,DeleteRule]);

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
                    statsArr.push(rulesList[key][keys]=== null ? "0":rulesList[key][keys]);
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

    const deleteRule = (delmapid, ruleid) => {
        console.log("ruleid", ruleid)
        let ruleDataForDelete = {
            mapId: props?.mapId,
            ruleId: ruleid.toString(),
            deviceId: deviceIpAddress,
        };

        console.log("deleting rule it ");
        dispatch(deleteRuleData(ruleDataForDelete));
        let timerId;
        if (!timerId) {
            timerId = setTimeout(() => {
                dispatch(
                    getRuleData({
                        mapId: props?.mapId,
                        deviceId: deviceIpAddress,
                    })
                )
                timerId = null;
            }, 2000);
        }
    };

    return (
        <>
            {configFilter && (
                <Grid
                    data={configFilter}
                    columns={[
                        {
                            name: "Rule Id",
                            width: "10px",
                            formatter: (cell) =>
                                _(<span className="fw-semibold">{cell}</span>),
                        },

                        {
                            name: "Stats",
                            width: "10px",
                            formatter: (cell) => {
                                if (cell === null) {
                                    return "0";
                                }
                                return _(<a href="/#"> {cell} </a>);
                            },
                        },
                        {
                            name: "Filters",
                            width: "120px",
                            formatter: (cell) =>
                                _(
                                    <>
                                        <div className="d-flex flex-row align-items-center justify-content-between overflow-auto">
                                            <div>
                                                {(() => {
                                                    try {
                                                        const parsedData = JSON.parse(cell);
                                                        return Object.keys(parsedData).map((d, index) => (
                                                            <React.Fragment key={d}>
                                                                {parsedData[d] !== null && (
                                                                    <>
                                                                        <span className="fw-bold">{d.toUpperCase()}</span> :{" "}
                                                                        <span>{parsedData[d]}</span>,{" "}
                                                                    </>
                                                                )}
                                                            </React.Fragment>
                                                        ));
                                                    } catch (error) {
                                                        return ""; // Return empty string or some fallback value when JSON parsing fails
                                                    }
                                                })()}
                                            </div>
                                            {/* <div>
                                {Object.values(JSON.parse(cell)).map((d) => (
                                    <span key={d}>{d}</span>
                                ))}
                                </div> */}
                                        </div>
                                    </>
                                ),
                        },
                        {
                            name: "Actions",
                            width: "30px",
                            formatter: (cell, row) =>
                                _(
                                    <td className="d-flex justify-content-around align-items-center">
                                        <div className="edit">
                                            <button
                                                className="btn btn-sm btn-success edit-item-btn"
                                                onClick={() => {
                                                    console.log(row._cells[0].data);
                                                    onEditRules(row._cells[0].data);
                                                }}
                                                data-bs-toggle="modal"
                                                data-bs-target="#showModal"
                                            >
                                                Edit
                                            </button>
                                        </div>
                                        <div className="remove">
                                            <button
                                                className="btn btn-sm btn-danger remove-item-btn"
                                                onClick={(ruleId) =>
                                                    deleteRule(
                                                        props?.ruleId,
                                                        row._cells[0].data
                                                    )
                                                }
                                                data-bs-toggle="modal"
                                                data-bs-target="#deleteRecordModal"
                                            >
                                                Del
                                            </button>
                                        </div>
                                    </td>
                                ),
                        },
                    ]}
                    search={true}
                    sort={true}
                    pagination={{ enabled: false, limit: 10 }}
                />
            )}
        </>
    );
};

export default FilterCriteriaTable;
