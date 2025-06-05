import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import PropTypes from "prop-types";
import { logoutUser } from "../../store/actions";
import withRouter from "../../Components/Common/withRouter";

const Logout = () => {
  const dispatch = useDispatch();

  const isUserLogout = useSelector((state) => state.Login.isUserLogout);

  useEffect(() => {
    dispatch(logoutUser());
  }, [dispatch]);

  if (isUserLogout) {
    return <Navigate to="/login" replace />;
  }

  return null;
};

Logout.propTypes = {
  history: PropTypes.object, // no longer used; can be removed if unnecessary
};

export default withRouter(Logout);
