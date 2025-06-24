import React from "react";
import { Container } from "reactstrap";
import InventoryManagementList from "../DashboardInventory/InventoryManagementList";

const Inventory = (props) => {
  document.title = "MV-NMS" + " | Inventory";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <InventoryManagementList />
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Inventory;
