import "./Awards.css";
import Award from "./Award";

let awards = [
  {
    icon: "fa-solid fa-trophy",
    number: "32 M",
    title: "Blue Burmin Award",
  },
  {
    icon: "fa-solid fa-briefcase",
    number: "43 M",
    title: "Mimo X11 Award",
  },
  {
    icon: "fa-solid fa-lightbulb",
    number: "51 M",
    title: "Australian UGC Award",
  },
  {
    icon: "fa-solid fa-heart",
    number: "42 M",
    title: "IITCA Green Award",
  },
];

export default function Awards() {
  return (
    <section class="awards padding">
      <div class="container">
        <div class="heading">
          <h1>
            Over 1,24,000+ Happy User Bieng With Us Still They Love Our Services
          </h1>
          <p>Our Awards</p>
        </div>
        <div class="content grid4 mtop">
          {awards.map((v, i) => (
            <Award key={i} icon={v.icon} number={v.number} title={v.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
