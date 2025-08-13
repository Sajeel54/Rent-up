import React from "react";
import Back from "./Back";
import Types from "./Types";
import serviceBg from "../assets/about.jpg";

export default function Services() {
  return (
    <section className="Services">
      <Back
        heading1="Blog"
        heading2="Blog Grid - Our Blogs"
        image={serviceBg}
      />
      <Types />
    </section>
  );
}
