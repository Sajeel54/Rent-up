import "./Back.css";

export default function Back(props) {
  return (
    <div className="back">
      <div className="container">
        <span>{props.heading1}</span>
        <h1>{props.heading2}</h1>
      </div>
      <img src={props.image} alt="" />
    </div>
  );
}
