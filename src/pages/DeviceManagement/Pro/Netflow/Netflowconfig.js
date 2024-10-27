import React, { useState, useEffect } from "react";
import Loader from "../../../../Components/Common/Loader";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import {  UPDATE_NETFLOW_CONFIG_DATA } from "../../../../helpers/url_helper";
import { getNetflowConfigData } from "../../../../store/AdvancedPacketBroker/action";
import { toast } from "react-toastify";
import axios from "axios";
import {
    Button,
    Card,
    CardBody,
    Col,
    Row,
    FormGroup,
    Label,
    Input,
    Spinner
} from "reactstrap";

function Netflowconfig(props) {
    document.title = process.env.REACT_APP_NMS === "DPB_MODE_NMS" ? "PM-NMS" : "PM-NMS" + " | Netflow Information";
    
    const dispatch = useDispatch();
    const { id: deviceId } = useParams();
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({});
    const [modifiedFields, setModifiedFields] = useState({});

    const netflowConfig = useSelector(state => state.AdvancedPP_reducer.pro_getnetflowconfig);

    useEffect(() => {
        fetchData();
    }, [dispatch]);

    useEffect(() => {
        if (netflowConfig) {
            const initialData = Object.fromEntries(
                Object.entries(netflowConfig).filter(([key]) => key !== 'Interface Id')
            );
            setFormData(initialData);
        }
    }, [netflowConfig]);

    const fetchData = () => {
        dispatch(getNetflowConfigData(deviceId));
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
        setModifiedFields(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const payload = {
                deviceId,
                isUpdate: true,
                ...modifiedFields
            };

            const response = await axios.post(UPDATE_NETFLOW_CONFIG_DATA, payload);

            if (response?.statusCode === 200) {
                toast.success("Configuration updated successfully", {
                    toastId: "update-success",
                    pauseOnFocusLoss: false
                });
                fetchData();
                setModifiedFields({});
            } else {
                toast.error(response?.message || "Update failed", {
                    toastId: "update-error",
                    pauseOnFocusLoss: false
                });
            }
        } catch (error) {
            toast.error("Failed to update configuration", {
                toastId: "update-error",
                pauseOnFocusLoss: false
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div>
            <Card>
                <CardBody>
                    <Row>
                        {Object.entries(formData).map(([key, value]) => (
                            <Col md={4} key={key}>
                                <FormGroup>
                                    <Label for={key}>{key}</Label>
                                    <Input
                                        id={key}
                                        type="text"
                                        value={value || ""}
                                        onChange={(e) => handleInputChange(key, e.target.value)}
                                        onFocus={(e) => e.target.addEventListener("wheel", function (e) { e.preventDefault() }, { passive: false })}
                                    />
                                </FormGroup>
                            </Col>
                        ))}
                    </Row>
                    <Row className="mt-3">
                        <Col>
                            <Button 
                                color="primary"
                                onClick={handleSave}
                                disabled={isSaving || Object.keys(modifiedFields).length === 0}
                            >
                                {isSaving ? <Spinner size="sm" /> : "Save Changes"}
                            </Button>
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </div>
    );
}

export default Netflowconfig;