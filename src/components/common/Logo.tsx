import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/shop" className="logo">
      <img src="/assets/logo.svg" alt="orven logo" />
    </Link>
  );
};

export default Logo;
