import "./Hero.css";
import Filter from "./Filter";
import { useState } from "react";

export default function Hero() {
  const [filterToggle, setFilterToggle] = useState(false);
  const toggleHandler = () => {
    setFilterToggle((prev) => !prev);
  };
  let classes = filterToggle ? "show" : "hide";
  let icon = filterToggle
    ? "fa-solid fa-chevron-up"
    : "fa-solid fa-chevron-down";
  return (
    <section className="hero">
      <div className="container">
        <div className="heading">
          <h1>Search Your Next Home </h1>
          <p>Find new &; featured property located in your local city.</p>
        </div>
      </div>
      <Filter toggle="filter" />

      <div className="toggle-filter">
        <div className="toggle-filter-heading">
          <p>Filter</p>
          <i class={icon} onClick={toggleHandler}></i>
        </div>
        <Filter toggle={classes} />
      </div>
    </section>
  );
}
