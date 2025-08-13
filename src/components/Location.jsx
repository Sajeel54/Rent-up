import "./Location.css";
import city1 from "../assets/city-1.png";
import city2 from "../assets/city-2.png";
import city3 from "../assets/city-3.png";
import city4 from "../assets/city-4.png";
import city5 from "../assets/city-5.png";
import city6 from "../assets/city-6.png";
import City from "./City";

const cities = [
  {
    image: city1,
    name: "New Orleans, Louisiana",
    villas: 12,
    offices: 7,
    apartments: 10,
  },
  {
    image: city2,
    name: "Jerrsy, United State",
    villas: 12,
    offices: 7,
    apartments: 10,
  },
  {
    image: city3,
    name: "Liverpool, London",
    villas: 12,
    offices: 7,
    apartments: 10,
  },
  {
    image: city4,
    name: "NewYork, United States",
    villas: 12,
    offices: 7,
    apartments: 10,
  },
  {
    image: city5,
    name: "Montreal, Canada",
    villas: 12,
    offices: 7,
    apartments: 10,
  },
  {
    image: city6,
    name: "California, USA",
    villas: 12,
    offices: 7,
    apartments: 10,
  },
];

export default function Location() {
  return (
    <section class="location padding">
      <div class="container">
        <div class="heading">
          <h1>Explore By Location</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam.
          </p>
        </div>
        <div class="content grid3 mtop">
          {cities.map((v, i) => (
            <City
              key={i}
              image={v.image}
              name={v.name}
              villas={v.villas}
              offices={v.offices}
              apartments={v.apartments}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
