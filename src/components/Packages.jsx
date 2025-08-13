import Heading from "./Heading";
import "./Packages.css";
import Plan from "./Plan";

let plans = [
  {
    name: "Basic",
    price: 29,
    priceUnit: "per user, per month",
    features: [
      { text: "99.5% Uptime Guarantee", included: true },
      { text: "120GB CDN Bandwidth", included: true },
      { text: "5GB Cloud Storage", included: true },
      { text: "Personal Help Support", included: false },
      { text: "Enterprise SLA", included: false },
    ],
    buttonText: "Start Basic",
    buttonStyle: {
      background: "rgb(255, 255, 255)",
      color: "rgb(39, 174, 96)",
    },
    best: false,
  },
  {
    name: "Standard",
    price: 49,
    priceUnit: "per user, per month",
    features: [
      { text: "99.5% Uptime Guarantee", included: true },
      { text: "150GB CDN Bandwidth", included: true },
      { text: "10GB Cloud Storage", included: true },
      { text: "Personal Help Support", included: true },
      { text: "Enterprise SLA", included: false },
    ],
    buttonText: "Start Standard",
    buttonStyle: {
      background: "rgb(39, 174, 96)",
      color: "rgb(255, 255, 255)",
    },
    best: true,
  },
  {
    name: "Platinum",
    price: 79,
    priceUnit: "2 user, per month",
    features: [
      { text: "100% Uptime Guarantee", included: true },
      { text: "200GB CDN Bandwidth", included: true },
      { text: "20GB Cloud Storage", included: true },
      { text: "Personal Help Support", included: true },
      { text: "Enterprise SLA", included: true },
    ],
    buttonText: "Start Platinum",
    buttonStyle: {
      background: "rgb(255, 255, 255)",
      color: "rgb(39, 174, 96)",
    },
    best: false,
  },
];

export default function Packages(props) {
  return (
    <section className="price padding">
      <div className="container">
        {props.showHeading && (
          <Heading
            heading="Select Your Package"
            text="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis 
                 praesentium voluptatum deleniti atque corrupti quos dolores"
          />
        )}
        <div className="content grid3 mtop">
          {plans.map((v, i) => (
            <Plan plan={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
