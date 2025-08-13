export default function Package({ plan }) {
  return (
    <div className="box shadow">
      <div className="topbtn">
        {plan.best && <button className="btn3">Best Value</button>}
      </div>

      <h3>{plan.name}</h3>
      <h1>
        <span>$</span>
        {plan.price}
      </h1>
      <p>{plan.priceUnit}</p>

      <ul>
        {plan.features.map((feature, index) => (
          <li key={index}>
            <label
              style={{
                background: feature.included
                  ? "rgba(39, 174, 96, 0.12)"
                  : "rgba(220, 53, 69, 0.12)",
                color: feature.included
                  ? "rgb(39, 174, 96)"
                  : "rgb(220, 56, 72)",
              }}
            >
              <i
                className={`fa-solid ${feature.included ? "fa-check" : "fa-x"}`}
              ></i>
            </label>
            <p>{feature.text}</p>
          </li>
        ))}
      </ul>

      <button className="btn5" style={plan.buttonStyle}>
        {plan.buttonText}
      </button>
    </div>
  );
}
