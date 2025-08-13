import { useEffect, useState } from "react";
import menuIcon from "../assets/logo.png";
import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [toggle, setToggle] = useState(false);

  let onToggleHandler = () => {
    setToggle((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1100) {
        setToggle(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let classes = toggle ? "small" : "flex";
  let icon = toggle ? "fa fa-times" : "fa fa-bars";

  return (
    <header>
      <div className="container flex">
        <div className="logo">
          <img src={menuIcon} alt="" />
        </div>
        <div className="nav">
          <ul className={classes}>
            <li>
              <Link to="/">home</Link>
            </li>
            <li>
              <Link to="/about">about</Link>
            </li>
            <li>
              <Link to="/services">services</Link>
            </li>
            <li>
              <Link to="/blog">blog</Link>
            </li>
            <li>
              <Link to="/pricing">pricing</Link>
            </li>
            <li>
              <Link to="/contact">contact</Link>
            </li>
          </ul>
        </div>
        <div className="button flex">
          <h4>
            <span>2</span> My List
          </h4>
          <button className="btn1" fdprocessedid="59pt7">
            <i className="fa fa-sign-out"></i> Sign In
          </button>
        </div>
        <div className="toggle">
          <button onClick={onToggleHandler}>
            <i className={icon}></i>
          </button>
        </div>
      </div>
    </header>
  );
}
