import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import { GET_TCP_ENCAP_COMMON } from '../../../../../../helpers/url_helper';
import { Spinner, Table } from 'reactstrap';
import NoDataFound from '../../../NoData';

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
        <div className='d-flex justify-content-center align-items-center' style={{ height: '200px' }}>
            <Spinner color="primary" />
        </div>
    );
    
    if (!commonData) return <NoDataFound />;

    return (
        <Table bordered>
            <tbody>
                <tr>
                    <td>Feature On: <span style={{float: 'right'}}>{commonData["Feature On"] ? 'Yes' : 'No'}</span></td>
                    <td>Server Count: <span style={{float: 'right'}}>{commonData["Server Cnt"] || 'N/A'}</span></td>
                </tr>
                <tr>
                    <td>MAC Stream Count: <span style={{float: 'right'}}>{commonData["Mac Stream Cnt"] || 'N/A'}</span></td>
                    <td>Server Group Count: <span style={{float: 'right'}}>{commonData["Server Grp Cnt"] || 'N/A'}</span></td>
                </tr>
            </tbody>
        </Table>
    )
}

export default TCP_ENCAP_CommonConf
