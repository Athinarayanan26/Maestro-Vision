import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import FilterCriteriaForm from './filterCriteriaform';
import FilterCriteriaTable from './filterCriteriaTable';
import {
    getRuleData,
    getOneRuleData,
    setRuleData,
} from "../../../store/PacketProker/action";

const FilterCriteriaTab = (props) => {

    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [editRuleFormData, setEditRuleFormData] = useState(null);
    const [submitEvent, setSubmitEvent] = useState();


    const handleGetOneRuleData = (data) => {
        setEditRuleFormData(data);
    };

    const handleRuleSubmit = (event) => {
        setSubmitEvent(event)
    };

    const resetEditRuleFormData = () => {
        setEditRuleFormData(null);
    };


    return (
        <>
            <div className='row'>
                <div className='col-4'>
                    < FilterCriteriaForm mapId={props.EditMapData?.mapId} getOneRule={editRuleFormData} handleRuleSubmit={handleRuleSubmit} refresh={resetEditRuleFormData} />
                </div>
                <div className='col-8'>
                    < FilterCriteriaTable mapId={props.EditMapData?.mapId} onGetOneRuleData={handleGetOneRuleData} submitEvent={submitEvent} />
                </div>
            </div>
        </>
    );
};

export default FilterCriteriaTab;
