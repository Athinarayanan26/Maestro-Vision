import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Form, FormGroup, Label, Input, Button, Row, Col } from "reactstrap";
import { MATCH_MODE_OPTIONS, PRIORITIES_LIST } from "../../../../common/locale";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ACLGroupEditForm = ({ selectedGroup, onSave }, ref) => {
  const [matchMode, setMatchMode] = useState("full match");
  const { id: deviceId } = useParams();

  const [priorityList, setPriorityList] = useState(
    PRIORITIES_LIST.map((item, idx) => ({ name: item, order: idx + 1 }))
  );

  const pro_getgroupPriorityData = useSelector(
    (state) => state?.AdvancedPP_reducer?.pro_getgroupPriorityData
  );

  const handleOrderChange = (index, value) => {
    const updatedList = [...priorityList];
    updatedList[index].order = Number(value);
    setPriorityList(updatedList);
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault(); // handleSubmit can now be called manually (without event)

    const sortedPriority = [...priorityList]
      .sort((a, b) => a.order - b.order)
      .map((item) => item.name);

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

  // 👇 Expose handleSubmit to parent using ref
  useImperativeHandle(ref, () => ({
    submitForm: () => handleSubmit(),
  }));

  useEffect(() => {
    if (pro_getgroupPriorityData) {
      const groupData = pro_getgroupPriorityData.aclGroups?.[selectedGroup];
      if (groupData) {
        const fetchedMatchMode = groupData["Match Mode"] || "full match";
        const fetchedPriority = groupData.Priority || PRIORITIES_LIST;
        console.log("fetchedPriority", fetchedPriority);

        setMatchMode(fetchedMatchMode);
        setPriorityList(
          fetchedPriority.map((item, idx) => ({
            name: item,
            order: idx + 1,
          }))
        );
      }
    }
  }, [pro_getgroupPriorityData, selectedGroup]);

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <FormGroup tag="fieldset">
          <Label>Match Mode</Label>
          {MATCH_MODE_OPTIONS.map((option) => (
            <FormGroup check key={option.value}>
              <Input
                type="radio"
                name="matchMode"
                value={option.value}
                checked={matchMode === option.value}
                onChange={(e) => setMatchMode(e.target.value)}
              />{" "}
              <Label check>{option.label}</Label>
            </FormGroup>
          ))}
        </FormGroup>

        <FormGroup>
          <Label>Priority Order (Enter Order Numbers)</Label>
          <Row>
            {priorityList.map((item, index) => (
              <Col md={6} key={item.name} className="mb-2">
                <div className="d-flex align-items-center gap-2">
                  <Input
                    type="text"
                    min="1"
                    value={item.order}
                    onChange={(e) => handleOrderChange(index, e.target.value)}
                    style={{ width: "80px" }}
                  />
                  <span>{item.name}</span>
                </div>
              </Col>
            ))}
          </Row>
        </FormGroup>
      </Form>
    </>
  );
};

export default React.memo(forwardRef(ACLGroupEditForm));
