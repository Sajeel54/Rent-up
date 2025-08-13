import React from "react";
import p1 from "../assets/p-1.png";
import p2 from "../assets/p-2.png";
import p3 from "../assets/p-3.png";
import p4 from "../assets/p-4.png";
import p5 from "../assets/p-5.png";
import p6 from "../assets/p-6.png";
import "./Recent.css";
import PropertCard from "./PropertCard";
import Heading from "./Heading";

let properties = [
  {
    image: p1,
    status: 0,
    title: "Red Carpet Real Estate",
    location: "210 Zirak Road, Canada",
    price: 3700,
    unit: "/sqft",
    type: "Apartment",
  },
  {
    image: p2,
    status: 1,
    title: "Fairmount Properties",
    location: "5698 Zirak Road, NewYork",
    price: 9750,
    unit: "/sqft",
    type: "Condos",
  },
  {
    image: p3,
    status: 0,
    title: "The Real Estate Corner",
    location: "5624 Mooker Market, USA",
    price: 5860,
    unit: "/sqft",
    type: "Offices",
  },
  {
    image: p4,
    status: 1,
    title: "Herringbone Realty",
    location: "5621 Liverpool, London",
    price: 7540,
    unit: "/sqft",
    type: "Homes & Villas",
  },
  {
    image: p5,
    status: 0,
    title: "Brick Lane Realty",
    location: "210 Montreal Road, Canada",
    price: 4850,
    unit: "/sqft",
    type: "Commercial",
  },
  {
    image: p6,
    status: 1,
    title: "Banyon Tree Realty",
    location: "210 Zirak Road, Canada",
    price: 2742,
    unit: "/sqft",
    type: "Apartment",
  },
];

export default function Recent(props) {
  return (
    <section class="recent padding">
      <div class="container">
        {props.showHeading && (
          <Heading
            heading="Recent Property Listed"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
          />
        )}
        <div class="content grid3 mtop">
          {properties.map((v, i) => (
            <PropertCard
              key={i}
              status={v.status}
              image={v.image}
              title={v.title}
              location={v.location}
              price={v.price}
              unit={v.unit}
              type={v.type}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
