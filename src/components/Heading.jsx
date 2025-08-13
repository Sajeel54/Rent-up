import React from "react";

export default function Heading(props) {
  return (
    <div class="heading">
      <h1>{props.heading}</h1>
      <p>{props.text}</p>
    </div>
  );
}
