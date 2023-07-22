import React, { useEffect, useState } from 'react';


import { Grid, _ } from "gridjs-react";
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getOneRuleData, getRuleData } from '../../../store/actions';

const FilterCriteriaTable = (props) => {

   
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;

    useEffect(() => {
        dispatch(
            getRuleData({
                mapId: props?.mapId,
                deviceId: deviceIpAddress,
            })
        )
    }, []);

    const PacketProkerOneMapRuleList = useSelector(
        (state) => state?.PacketProker_reducer?.getRule_red
    );
    console.log("PacketProkerOneMapRuleList",PacketProkerOneMapRuleList)


    const configFilter = [
        { ruleId: 1, stats: 'Enable', filters: '{"key": "value"}' },
        { ruleId: 2, stats: 'Disable', filters: '{"key": "value"}' },
        // Add more rows here as needed
    ];


    const onEditRules = (id, editid) => {
        // console.log("Edit", id, mapRuleData.mapId);
        //console.log(editid);

        dispatch(
            getOneRuleData({
                // mapId: localStorage.getItem("mapId"),
                ruleId: id.toString(),
                deviceId: deviceIpAddress,
            })
        );

    };
    return (
        <>
         {PacketProkerOneMapRuleList && (
            <Grid
                data={PacketProkerOneMapRuleList}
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
                                        {Object.keys(JSON.parse(cell)).map((d, index) => (
                                                    <>
                                                        {/* {(index >= 4 || index >= 8 || index >= 12) ? (
                                        <>
                                            <span className="fw-bold" key={d}>
                                            {d.toUpperCase()}
                                            </span>
                                            {" : "}
                                            <span>
                                            {JSON.parse(cell)[d]}
                                            </span>{" "}
                                            {", "} <br />
                                        </>
                                        ) : ( */}
                                                        <>
                                                            {JSON.parse(cell)[d] != null ? (
                                                                <>
                                                                    <span className="fw-bold" key={d}>
                                                                        {d.toUpperCase()}
                                                                    </span>
                                                                    {" : "}
                                                                    <span>
                                                                        {JSON.parse(cell)[d]}
                                                                    </span>{" "}
                                                                    {", "}
                                                                </>
                                                            ) : (
                                                                ""
                                                            )}
                                                        </>
                                                        {/* )} */}
                                                    </>
                                                )
                                            )}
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
                                            // onClick={() =>
                                            //     deleteRule(
                                            //         mapRuleData.mapId,
                                            //         row._cells[0].data
                                            //     )
                                            // }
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
