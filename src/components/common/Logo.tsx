import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/home" className="logo">
      <img src="/assets/logo.svg" alt="orven logo" />
    </Link>
  );
};

export default Logo;
