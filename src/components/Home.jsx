import React from "react";
import Hero from "./Hero";
import Types from "./Types";
import Recent from "./Recent";
import Awards from "./Awards";
import Location from "./Location";
import Team from "./Team";
import Packages from "./Packages";

export default function Home() {
  return (
    <div>
      <Hero />
      <Types showHeading={true} />
      <Recent showHeading={true} />
      <Awards />
      <Location />
      <Team />
      <Packages showHeading={true} />
    </div>
  );
}
