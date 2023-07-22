import React, { useEffect, useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import Select from 'react-select';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import * as Yup from 'yup'; // Import Yup for validation
import { getInterfaceData } from "../../../store/Interfaces/action";
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setMapData } from '../../../store/actions';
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

    useEffect(() => {
        dispatch(
            getRuleData({
                mapId: props.EditMapData?.mapId,
                deviceId: deviceIpAddress,
            })
        )
    }, []);


    const onEditRules = (props) => {


    };


    return (
        <>
            <div className='row'>
                <div className='col-4'>
                    < FilterCriteriaForm onEditRules={onEditRules} />
                </div>
                <div className='col-8'>
                    < FilterCriteriaTable mapId={props.EditMapData?.mapId} />
                </div>
            </div>
        </>
    );
};

export default FilterCriteriaTab;
