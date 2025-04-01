import { Card, CardBody } from "reactstrap";
import Loader from "../../../../../Components/Common/Loader";

export const LoadingState = () => (
  <Card>
    <CardBody>
      <Loading />
    </CardBody>
  </Card>
);
export const Loading = () => (
  <div className="text-center py-4">
    <Loader color="primary" />
    <p className="mt-2">Loading configuration...</p>
  </div>
);
export const EmptyState = ({
  message = "Select an interface to view configuration",
}) => (
  <Card>
    <CardBody>
      <div className="text-center py-4 text-muted">
        <p className="text-muted">{message}</p>
      </div>
    </CardBody>
  </Card>
);
