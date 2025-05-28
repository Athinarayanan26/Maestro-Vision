import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
} from "reactstrap";
import AccountIcon from "../../assets/images/account.png";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../../store/actions";

const ProfileDropdown = () => {
  const dispatch = useDispatch();
  let navigate = useNavigate();

  const reduxUser = useSelector((state) => state.Login.user);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const getStoredUsername = () => {
    try {
      const stored = sessionStorage.getItem("authUser");
      return stored ? JSON.parse(stored).username : null;
    } catch {
      return null;
    }
  };

  const username = useMemo(() => {
    return reduxUser?.username || getStoredUsername() || "guest";
  }, [reduxUser]);

  const displayName = useMemo(() => {
    const name = username.split("@")[0];
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }, [username]);

  const handleLogout = () => {
    const authUser = JSON.parse(sessionStorage.getItem("authUser") || "{}");
    dispatch(logoutUser({ refreshToken: authUser.refreshToken, navigate }));
  };

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown} className="ms-sm-3">
      <DropdownToggle tag="button" type="button" className="btn border-0">
        <span className="d-flex align-items-center gap-1">
          <img src={AccountIcon} width={18} height={18} alt="User" />
          <span className="d-none d-sm-inline">{displayName}</span>
        </span>
      </DropdownToggle>
      <DropdownMenu className="dropdown-menu-end">
        <DropdownItem tag={Link} to="/profile">
          <i className="mdi mdi-account-circle text-muted fs-16 align-middle me-1" />
          <span className="align-middle">Profile</span>
        </DropdownItem>
        <DropdownItem onClick={() => handleLogout()}>
          <i className="mdi mdi-logout text-muted fs-16 align-middle me-1" />
          <span className="align-middle" data-key="t-logout">
            Logout
          </span>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
};

export default ProfileDropdown;
