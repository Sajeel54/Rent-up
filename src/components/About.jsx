import Back from "./Back";
import about from "../assets/about.jpg";
import immio from "../assets/immio.jpg";
import "./About.css";

export default function About() {
  return (
    <section className="about">
      <Back
        heading1={"About Us"}
        heading2={"About Us - Who We Are?"}
        image={about}
      />
      <div className="container flex mtop">
        <div className="left row">
          <div className="heading">
            <h1>Our Agency Story</h1>
            <p>Check out our company story and work process</p>
          </div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip.
          </p>
          <button className="btn2" fdprocessedid="q4uhl">
            More About Us
          </button>
        </div>
        <div className="right row">
          <img src={immio} alt="" />
        </div>
      </div>
    </section>
  );
}
