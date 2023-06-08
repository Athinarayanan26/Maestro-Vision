import React, { useState } from 'react';
import Select from 'react-select';
import { useSelector } from 'react-redux';
import moment from 'moment';
import FilterJSON from '../../common/FilterJSON';
import { MarketplaceChart } from '../Charts/MarketLineCharts';
import { Card } from 'react-bootstrap';
import { CardBody, CardHeader } from 'reactstrap';


const DynamicGraph = () => {
    const [selectedFields, setSelectedFields] = useState([]); // Selected fields
    const transponderList = useSelector((state) => state?.OpticalMonitor_reducer?.opticalMonitorData?.transponderList);
    let formattedLabels = transponderList?.map((transponder) => moment(transponder.timestamp).format("HH:mm:ss"));
    let power = [];
    let Temperature = [];
    let OutputPower = [];

    transponderList?.forEach((transponder) => {
        power.push({ name: transponder.piuName, data: transponder.power });
        Temperature.push({ name: transponder.piuName, data: transponder.temp });
        OutputPower.push({ name: transponder.piuName, data: transponder.outputPower });
    });

    const transponderPowerLiveStream = FilterJSON(power);
    const transponderTemperatureLiveStream = FilterJSON(Temperature);
    const transponderOutputPowerLiveStream = FilterJSON(OutputPower);

    const data = {
        power: transponderPowerLiveStream,
        Temperature: transponderTemperatureLiveStream,
        OutputPower: transponderOutputPowerLiveStream
    };

    const handleFieldChange = (selectedOptions) => {
        const selectedValues = selectedOptions.map((option) => option.value);
        setSelectedFields(selectedValues);
    };



    const fieldOptions = Object.keys(data).map((field) => ({
        value: field,
        label: field,
    }));

    return (
        <div>
            <div className="container">
                <Select
                    className="select-container"
                    options={fieldOptions}
                    value={fieldOptions.filter((option) =>
                        selectedFields.includes(option.value)
                    )}
                    isMulti
                    closeMenuOnSelect={false}
                    onChange={handleFieldChange}
                    placeholder="Select PIU Parameter for graph"

                />
            </div>
            <div className="row">
                {selectedFields.map((field, index) => (
                    <div className='col-4' key={index}>
                        <Card className="mt-4">
                            <CardHeader style={{ color: "#0ab39c" }}>{field}</CardHeader>
                            <CardBody>
                                <MarketplaceChart

                                    data={data[field]}
                                    label={formattedLabels}
                                    title={field}
                                    dataColors='["--vz-secondary","--vz-warning","--vz-danger","--vz-success"]'
                                />
                            </CardBody>

                        </Card>
                    </div>
                ))}
            </div>
        </div>

    );
};


export default DynamicGraph;

