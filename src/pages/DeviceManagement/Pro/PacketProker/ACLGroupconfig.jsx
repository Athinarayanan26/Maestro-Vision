import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  Form,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
  Card,
  CardBody,
} from "reactstrap";
import { MATCH_MODE_OPTIONS, PRIORITIES_LIST } from "../../../../common/locale";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const ACLGroupEditForm = ({ selectedGroup, onSave }, ref) => {
  const { id: deviceId } = useParams();
  const pro_getgroupPriorityData = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getgroupPriorityData
  );

  const [matchMode, setMatchMode] = useState("full match");

  // Start with empty order values
  const [priorityList, setPriorityList] = useState(
    PRIORITIES_LIST.map((item) => ({ name: item, order: "" }))
  );
  const [selectedOpt, setSelectedOpt] = useState([]);

  const handleOrderChange = (index, value) => {
    const updatedList = [...priorityList];
    updatedList[index].order = value;

    const updatedSelectedOpt = [...selectedOpt];
    updatedSelectedOpt[index] = value;

    // const orders = updatedList.map((item) => item.order);
    // const hasDuplicate = orders.length !== new Set(orders).size;

    // if (hasDuplicate) {
    //   toast.error("Duplicate priority selections are not allowed!");
    // }

    setPriorityList(updatedList);
    setSelectedOpt(updatedSelectedOpt);
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();

    const orders = priorityList.map((item) => item.order);
    const emptyExists = orders.some((order) => !order);

    if (emptyExists) {
      toast.error("All priority fields must be selected!");
      return;
    }

    const sortedPriority = priorityList.map((item) => item.order);

    const payload = {
      aclGroups: {
        [selectedGroup]: {
          "Match Mode": matchMode,
          Priority: sortedPriority,
        },
      },
      deviceId,
      isUpdate: "true",
    };

    console.log("Final Payload to Save ➡️", payload);
    onSave(payload);
  };

  useImperativeHandle(ref, () => ({
    submitForm: () => handleSubmit(),
  }));

  useEffect(() => {
    if (pro_getgroupPriorityData) {
      const groupData = pro_getgroupPriorityData.aclGroups?.[selectedGroup];
      if (groupData) {
        const fetchedMatchMode = groupData["Match Mode"] || "full match";
        const fetchedPriority = groupData.Priority || [];

        setMatchMode(fetchedMatchMode);

        if (fetchedPriority.length) {
          setPriorityList(
            fetchedPriority.map((item) => ({
              name: item,
              order: "",
            }))
          );
          // setSelectedOpt(fetchedPriority);
        } else {
          setPriorityList(
            PRIORITIES_LIST.map((item) => ({ name: item, order: "" }))
          );
          setSelectedOpt([]);
        }
      }
    }
  }, [pro_getgroupPriorityData, selectedGroup]);

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup tag="fieldset">
        <Label className="fw-bold">Match Mode</Label>
        <Row>
          {MATCH_MODE_OPTIONS.map((option) => (
            <Col key={option.value} sm={6} md={4} className="mb-2">
              <FormGroup check>
                <Input
                  type="radio"
                  name="matchMode"
                  value={option.value}
                  checked={matchMode === option.value}
                  onChange={(e) => setMatchMode(e.target.value)}
                  className="form-check-input"
                />
                <Label check className="ms-2">
                  {option.label}
                </Label>
              </FormGroup>
            </Col>
          ))}
        </Row>
      </FormGroup>

      <FormGroup>
        <Label className="fw-bold">Priority Configuration</Label>
        <Row>
          {priorityList.map((item, index) => (
            <Col md={6} key={item.name} className="mb-4">
              <Card className="h-100 bg-light shadow-sm rounded">
                <CardBody className="p-3">
                  <div className="d-flex align-items-center justify-content-between gap-3">
                    <div className="fw-bold">Priority {index + 1}</div>
                    <div className="text-muted w-25">{item.name}</div>
                    <div>
                      <i
                        className="ri-arrow-left-right-line"
                        style={{ fontSize: "20px" }}
                      ></i>
                    </div>
                    <Input
                      type="select"
                      className="w-50"
                      onChange={(e) => handleOrderChange(index, e.target.value)}
                    >
                      <option value="">Select priority</option>
                      {PRIORITIES_LIST.filter(
                        (name) =>
                          !selectedOpt.includes(name) || name === item.order
                      ).map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </Input>
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </FormGroup>
    </Form>
  );
};

export default React.memo(forwardRef(ACLGroupEditForm));
