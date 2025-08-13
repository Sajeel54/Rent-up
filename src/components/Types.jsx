import React from "react";
import H1 from "../assets/h1.png";
import H2 from "../assets/h2.png";
import H3 from "../assets/h3.png";
import H4 from "../assets/h4.png";
import H5 from "../assets/h5.png";
import "./Types.css";
import Type from "./Type";
import Heading from "./Heading";

let types = [
  {
    image: H1,
    type: "Family House",
    count: 122,
  },
  {
    image: H2,
    type: "House & Villa",
    count: 155,
  },
  {
    image: H3,
    type: "Apartment",
    count: 300,
  },
  {
    image: H4,
    type: "Office & Studio",
    count: 80,
  },
  {
    image: H5,
    type: "Villa & Condo",
    count: 80,
  },
];

export default function Types(props) {
  return (
    <section className="featured background">
      <div className="container">
        {props.showHeading && (
          <Heading
            heading="Featured Property Types"
            text="Find All Type of Property."
          />
        )}
        <div className="content grid5 mtop">
          {types.map((v, i) => (
            <Type key={i} image={v.image} type={v.type} count={v.count} />
          ))}
        </div>
      </div>
    </section>
  );
}
