import React from "react";
import blogBg from "../assets/about.jpg";
import Back from "./Back";
import Recent from "./Recent";

export default function Blog() {
  return (
    <section>
      <Back heading1="Blog" heading2="Blog Grid - Our Blogs" image={blogBg} />
      <Recent />
    </section>
  );
}
