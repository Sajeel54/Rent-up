import React from "react";
import Back from "./Back";
import pricing from "../assets/immio.jpg";
import Packages from "./Packages";

export default function Pricing() {
  return (
    <section>
      <Back
        heading1="30 days money back guarantee"
        heading2="No Extra Fees. Friendly Support"
        image={pricing}
      />
      <Packages />
    </section>
  );
}
