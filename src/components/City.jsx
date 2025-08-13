import React from "react";

export default function City(props) {
  return (
    <div class="box">
      <img src={props.image} alt="" />
      <div class="overlay">
        <h5>{props.name}</h5>
        <p>
          <label>{props.villas} Villas</label>
          <label>{props.offices} Offices</label>
          <label>{props.apartments} Apartments</label>
        </p>
      </div>
    </div>
  );
}
