import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_COMMON } from '../../../../../../helpers/url_helper';
import { Placeholder } from 'reactstrap';

const TCP_ENCAP_CommonConf = ({ searchTerm }) => {
    const [commonData, setCommonData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const deviceId = useParams().id;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.post(GET_TCP_ENCAP_COMMON, {
                    deviceId: deviceId
                })
                setCommonData(response)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching data:', error)
                setError(error)
                setLoading(false)
            }
        }

        fetchData()
    }, [deviceId])

    if (loading) return (
        <div className='d-flex flex-column'>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
            <Placeholder animation="glow">
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
                <Placeholder style={{width: '33%'}} />&nbsp;
            </Placeholder>
        </div>
    );
    if (!commonData) return (
        <div className="text-center p-4">
            <i className="ri-file-warning-line text-warning display-4 mb-3"></i>
            <p className="text-muted">No data available</p>
        </div>
    );

    const highlightText = (text) => {
        if (!searchTerm) return text;
        const parts = text.toString().split(new RegExp(`(${searchTerm})`, 'gi'));
        return parts.map((part, index) => 
            part.toLowerCase() === searchTerm.toLowerCase() ? 
            <span key={index} style={{ backgroundColor: 'yellow' }}>{part}</span> : part
        );
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div>Feature On:</div>
                <div><strong>{highlightText(commonData["Feature On"] ? 'Yes' : 'No')}</strong></div>
                <div>MAC Stream Count:</div>
                <div><strong>{highlightText(commonData["Mac Stream Cnt"] || 'N/A')}</strong></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div>Server Count:</div>
                <div><strong>{highlightText(commonData["Server Cnt"] || 'N/A')}</strong></div>
                <div>Server Group Count:</div>
                <div><strong>{highlightText(commonData["Server Grp Cnt"] || 'N/A')}</strong></div>
            </div>
        </div>
    )
}

export default TCP_ENCAP_CommonConf
