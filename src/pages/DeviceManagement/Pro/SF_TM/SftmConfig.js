import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { GET_SFTM_COMMON } from '../../../../helpers/url_helper';
import { useDeviceManagement } from '../../Context/DeviceManagementContext';

const SftmCommon = forwardRef(({ showToast }, ref) => {
    const { isAdmin } = useDeviceManagement();
    const deviceId = useParams().id;
    const [sftmCommon, setSftmCommon] = useState({
        "Phy Port Cnt": 0,
        "Tm Grp Cnt": 0,
        "Feature On": false
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        fetchSftmCommon();
    }, []);

    const fetchSftmCommon = async () => {
        try {
            setIsLoading(true);
            const response = await axios.post(GET_SFTM_COMMON, {
                deviceId: deviceId
            });
            setSftmCommon(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching SFTM common:', error);
            setIsLoading(false);
        }
    };

    useImperativeHandle(ref, () => ({
        handleRefresh: async () => {
            setIsRefreshing(true);
            try {
                await fetchSftmCommon();
            } catch (error) {
                console.error('Error refreshing SFTM common:', error);
            } finally {
                setIsRefreshing(false);
            }
        }
    }));

    return (
        <div className="row g-3 mb-4" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        }}>
            
        </div>
    );
});

SftmCommon.displayName = 'SftmCommon';
export default SftmCommon;
