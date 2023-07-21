import React, { useState,useEffect } from 'react';
import { Modals } from './Modal';
import { FaEdit } from 'react-icons/fa';
import { useSelector, useDispatch } from "react-redux";
import { useParams } from 'react-router-dom';
import { getInterfacesData } from '../../../store/PacketProker/action';






const CardComponent = () => {
    const deviceIpAddress = useParams().id;
    console.log("deviceIpAddress",deviceIpAddress)
    const [showModal, setShowModal] = useState(false);
    const [mapRuleData, setMapRuleData] = useState({});
    const [mapGeneralData, setMapGeneralData] = useState({});
    const [showFilterCriteria, setShowFilterCriteria] = useState(false);
    const dispatch = useDispatch();
    const PacketProkerMapList = useSelector(
    (state) => state?.PacketProker_reducer?.coOrdinateDataSet?.mapEntityList

    );
  console.log("interfaceConfigDataSet",PacketProkerMapList)

    useEffect(() => {
        dispatch(getInterfacesData(deviceIpAddress));
    }, [dispatch]);

    // Sample data with multiple objects
    const cardDataList = [
        {
            description: "Map successfully created",
            deviceId: "172.26.1.59",
            from: ["Ethernet4", "Ethernet5"], // Multiple values for 'From'
            isUpdate: false,
            mapId: "16",
            pushVlan: "23",
            to: ["Ethernet9", "Ethernet10"], // Multiple values for 'To'
        },
        // Add more data objects if you have multiple records
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "17",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "18",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "19",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "20",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "21",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "17",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "17",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "17",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        }, {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "17",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
        {
            description: "Another Description",
            deviceId: "172.26.1.60",
            from: ["Ethernet1", "Ethernet2"],
            isUpdate: true,
            mapId: "17",
            pushVlan: "34",
            to: ["Ethernet7", "Ethernet8"],
        },
    ];



    // Function to handle the delete action for each card
    const handleDeleteMap = (mapId) => {
        // Customize this function to handle the deletion (e.g., call an API or remove from the state)
        console.log(`Map with ID ${mapId} is deleted.`);
    };

    // Function to handle the create map action
    const handleCreateMap = () => {
        setShowModal(true);
        setShowFilterCriteria(true);
    };

    return (

        <div className="">
            <div className="card-containers gap-2">

                <button onClick={handleCreateMap} className='btn btn-success create-map-btn' style={{ position: "absolute", top: "21%", right: "3%" }}>
                    < i class="ri-pin-distance-fill" style={{ marginRight: '7px' }}></i>Create Map
                </button>

                {PacketProkerMapList?.map((cardData, index) => (
                    <div key={index} className='row card card-margin mt-5'>

                        <div className="card-header no-border d-flex justify-content-between">
                            <p className="card-text">Map ID: {cardData.mapId}</p>
                            <div className='d-flex justify-content-end gap-2'>
                                <button className='btn btn-primary btn-sm rounded-circle'>
                                    <FaEdit />
                                </button>
                                <button onClick={() => handleDeleteMap(cardData.mapId)} className='btn btn-danger btn-sm rounded-circle '>
                                    <i class="ri-delete-bin-3-fill" style={{ marginRight: '1px', }}></i>
                                </button>

                            </div>
                        </div>
                        <div className="card-body">

                            <p className="card-text">
                                Network Ports
                                {/* {cardData.from.map((item, index) => (
                                    <span key={index} className="from-item">
                                        {index > 0 && ','} {item}
                                    </span>
                                ))} */}
                            </p>


                            <p className="card-text">
                                Tool Ports:
                                {/* {cardData.to.map((item, index) => (
                                    <span key={index} className="to-item">
                                        {index > 0 && ','} {item}
                                    </span>
                                ))} */}
                            </p>
                            <p className="card-text">Push VLAN: {cardData.pushVlan}</p>
                            <p className="card-text">
                                Description :{cardData.description}

                            </p>




                        </div>

                    </div>
                ))}
            </div>
            <Modals
                showModal={showModal}
                setShowModal={setShowModal}
                mapGeneralData={mapGeneralData}
                // portChannelData={portChannelData}
                setMapGeneralData={setMapGeneralData}
                mapRuleData={mapRuleData}
                setMapRuleData={setMapRuleData}
                // defaultMapId={currentMapId}
                // configuringMap={configuringMap}
                // deleteMapDataByMapId={deleteMapDataByMapId}
                // configuringRule={configuringRule}
                // deleteRule={deleteRule}
                // editRule={editRule}
                showFilterCriteria={showFilterCriteria}
                setShowFilterCriteria={setShowFilterCriteria}
            />
        </div>
    );
};
export default CardComponent;
