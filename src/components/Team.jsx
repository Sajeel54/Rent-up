import "./Team.css";
import agent1 from "../assets/team-1.jpg";
import agent2 from "../assets/team-2.jpg";
import agent3 from "../assets/team-3.jpg";
import agent4 from "../assets/team-4.jpg";
import agent5 from "../assets/team-5.jpg";
import Agent from "./Agent";

let agents = [
  {
    listings: 50,
    image: agent1,
    location: "Liverpool, Canada",
    name: "Sargam S. Singh",
  },
  {
    listings: 70,
    image: agent2,
    location: "Montreal, Canada",
    name: "Harijeet M. Siller",
  },
  {
    listings: 80,
    image: agent3,
    location: "Denever, USA",
    name: "Anna K. Young",
  },
  {
    listings: 51,
    image: agent4,
    location: "2272 Briarwood Drive",
    name: "Michael P. Grimaldo",
  },
  {
    listings: 42,
    image: agent5,
    location: "2272 Briarwood Drive",
    name: "Michael P. Grimaldo",
  },
  {
    listings: 38,
    image: agent5,
    location: "Montreal, USA",
    name: "Adam K. Jollio",
  },
];

export default function Team() {
  return (
    <section className="team background">
      <div className="container">
        <div className="heading">
          <h1>Our Featured Agents</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam.
          </p>
        </div>
        <div className="content mtop grid3">
          {agents.map((v, i) => (
            <Agent
              key={i}
              listings={v.listings}
              image={v.image}
              location={v.location}
              name={v.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
