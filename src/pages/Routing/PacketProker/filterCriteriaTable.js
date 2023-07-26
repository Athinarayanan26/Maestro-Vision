import React, { useEffect, useState } from 'react';


import { Grid, _ } from "gridjs-react";
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { deleteRuleData, getOneRuleData, getRuleData } from '../../../store/actions';
import axios from 'axios';

const FilterCriteriaTable = (props) => {
console.log("props",props)

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [getRule_red,setgetRule_red] = useState();
    console.log("response",getRule_red)
    const ruleSuccess = useSelector((state) => state?.PacketProker_reducer?.setRule_red?.message === "Rule is configured successfully");
    console.log("ruleSuccess",ruleSuccess)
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
        // Define the URL and request body
        const url = 'http://localhost:8081/packet-broker/rule/list';
        const requestBody = {
            mapId: props?.mapId,
            deviceId: deviceIpAddress, // Make sure to define 'deviceIpAddress' before this point
        };

        // Make the API call
        axios.post(url, requestBody)
            .then((response) => {
                // Handle the response
                
                setgetRule_red(response)
            })
            .catch((error) => {
                // Handle errors
                console.error('Error fetching rules:', error);
            });
    }, [props?.mapId,ruleSuccess]); 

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
                console.log(keys);
                if (keys == "ruleId") {
                    ruleIdArr.push(rulesList[key][keys]);
                } else if (keys == "counters") {
                    statsArr.push(rulesList[key][keys]);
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

    console.log(configFilter);


    const onEditRules = async (id) => {
        await dispatch(
            getOneRuleData({
                mapId: props?.mapId,
                ruleId: id.toString(),
                deviceId: deviceIpAddress,
            })
        );
    };
    const getOneRule = useSelector((state) => state?.PacketProker_reducer?.getOneRule_red);
    props.onGetOneRuleData(getOneRule);

    const deleteRule = (delmapid, ruleid) => {
        console.log("Delete", ruleid);
        let ruleDataForDelete = {
            mapId: props?.mapId,
            ruleId: ruleid.toString(),
            deviceId: deviceIpAddress,
        };
        console.log("deleting rule it ");
        dispatch(deleteRuleData(ruleDataForDelete));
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
                            formatter: (cell) => _(<a href="/#"> {cell} </a>),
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
                                                        console.log(parsedData)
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
                                                onClick={() =>
                                                    deleteRule(
                                                        props?.mapId,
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
