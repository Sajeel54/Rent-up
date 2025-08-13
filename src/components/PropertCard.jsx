import "./PropertyCard.css";

export default function PropertCard(props) {
  let style =
    props.status === 0
      ? {
          background: "rgba(255, 152, 0, 0.1)",
          color: "rgb(255, 152, 0)",
        }
      : {
          background: "rgba(37, 181, 121, 0.1)",
          color: "rgb(37, 181, 121)",
        };
  return (
    <div class="box shadow">
      <div class="img">
        <img src={props.image} alt="" />
      </div>
      <div class="text">
        <div class="category flex">
          <span style={style}>For Rent</span>
          <i class="fa fa-heart"></i>
        </div>
        <h4>{props.title}</h4>
        <p>
          <i class="fa fa-location-dot"></i>
          {props.location}
        </p>
      </div>
      <div class="button flex">
        <div>
          <button class="btn2" fdprocessedid="coz4em">
            ${props.price}
          </button>{" "}
          <label htmlFor="">{props.unit}</label>
        </div>
        <span>{props.type}</span>
      </div>
    </div>
  );
}
