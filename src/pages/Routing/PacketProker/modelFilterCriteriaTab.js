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
    console.log("propsFilterCriteriaTab", props)
    const dispatch = useDispatch();
    const deviceIpAddress = useParams().id;
    const [editRuleFormData, setEditRuleFormData] = useState();

    useEffect(() => {
        dispatch(
            getRuleData({
                mapId: props.EditMapData?.mapId,
                deviceId: deviceIpAddress,
            })
        )
    }, []);

    const handleGetOneRuleData = (data) => {
        setEditRuleFormData(data)
    };




    return (
        <>
            <div className='row'>
                <div className='col-4'>
                    < FilterCriteriaForm mapId={props.EditMapData?.mapId} getOneRule={editRuleFormData} />
                </div>
                <div className='col-8'>
                    < FilterCriteriaTable mapId={props.EditMapData?.mapId} onGetOneRuleData={handleGetOneRuleData} />
                </div>
            </div>
        </>
    );
};

export default FilterCriteriaTab;
