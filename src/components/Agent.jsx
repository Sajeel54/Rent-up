export default function Agent(props) {
  return (
    <div className="box shadow">
      <button className="btn3" fdprocessedid="hbywpj">
        {props.listings} Listings
      </button>
      <div className="details">
        <div className="img">
          <img src={props.image} alt="" />
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <i className="fa fa-location-dot"></i>
        <label>{props.location}</label>
        <h4>{props.name}</h4>
        <ul>
          <li>
            <i className="fa-brands fa-facebook-f"></i>
          </li>
          <li>
            <i className="fa-brands fa-linkedin"></i>
          </li>
          <li>
            <i className="fa-brands fa-twitter"></i>
          </li>
          <li>
            <i className="fa-brands fa-instagram"></i>
          </li>
        </ul>
        <div className="button flex">
          <button fdprocessedid="x2m52f">
            <i className="fa fa-envelope"></i>Message
          </button>
          <button className="btn4" fdprocessedid="d73hv">
            <i className="fa fa-phone-alt"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
