import { Col, Container, Row } from "reactstrap";
import UserManagement from "../User/UserManagement";

const User = () => {
  document.title =
    process.env.REACT_APP_NMS === "DPB_MODE_NMS"
      ? "MV-NMS"
      : "MV-NMS | User Management";

  return (
    <div className="page-content">
      <Container fluid>
        <Row>
          <Col className="col-xxl-12 order-xxl-0 order-first">
            <UserManagement />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default User;
