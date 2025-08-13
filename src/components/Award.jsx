import "./Award.css";

export default function Award(props) {
  return (
    <div class="box">
      <div class="icon">
        <span>
          <i class={props.icon}></i>
        </span>
      </div>
      <h1>{props.number}</h1>
      <p>{props.title}</p>
    </div>
  );
}
