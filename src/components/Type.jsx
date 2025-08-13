import "./Type.css";

export default function Type(props) {
  return (
    <div className="box">
      <img src={props.image} alt="" />
      <h4>{props.type}</h4>
      <label>{props.count}</label>
    </div>
  );
}
