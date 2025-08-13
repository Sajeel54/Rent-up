export default function Filter(props) {
  return (
    <form className={"flex form " + props.toggle}>
      <div className="box">
        <span>City/Street</span>
        <input type="text" placeholder="Location" fdprocessedid="fjj15o" />
      </div>
      <div className="box">
        <span>Property Type</span>
        <input type="text" placeholder="Property Type" fdprocessedid="v2q2fm" />
      </div>
      <div className="box">
        <span>Price Range</span>
        <input type="text" placeholder="Price Range" fdprocessedid="l9n8sr" />
      </div>
      <div className="box">
        <h4>Advance Filter</h4>
      </div>
      <button className="btn1" fdprocessedid="dimm3l">
        <i className="fa fa-search"></i>
      </button>
    </form>
  );
}
