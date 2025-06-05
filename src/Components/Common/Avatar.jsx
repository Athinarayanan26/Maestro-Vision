// Get initials from full name or username
const getInitials = (name) => {
  if (!name) return "";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const Avatar = ({ username, size = 80, style = {}, className = "" }) => {
  const initials = getInitials(username);
  const bgColor = `#405189`;
  const defaultStyles = {
    width: size,
    height: size,
    backgroundColor: bgColor,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "600",
    fontSize: size / 2.5,
    userSelect: "none",
    ...style,
  };

  return (
    <div className={className} style={defaultStyles} title={username}>
      {initials}
    </div>
  );
};

export default Avatar;
