import "./Footer.css";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer>
      <div class="container">
        <div class="box">
          <div class="logo">
            <img src={logo} alt="" />
            <h2>Do You Need Help With Anything?</h2>
            <p>
              Receive updates, hot deals, tutorials, discounts sent straignt in
              your inbox every month
            </p>
            <div class="input flex">
              <input
                type="text"
                placeholder="Email Address"
                fdprocessedid="2czl8h"
              />
              <button fdprocessedid="owc5da">Subscribe</button>
            </div>
          </div>
        </div>
        <div class="box">
          <h3>LAYOUTS</h3>
          <ul>
            <li> Home Page </li>
            <li> About Page </li>
            <li> Service Page </li>
            <li> Property Page </li>
            <li> Contact Page </li>
            <li> Single Blog </li>
          </ul>
        </div>
        <div class="box">
          <h3>ALL SECTIONS</h3>
          <ul>
            <li> Headers </li>
            <li> Features </li>
            <li> Attractive </li>
            <li> Testimonials </li>
            <li> Videos </li>
            <li> Footers </li>
          </ul>
        </div>
        <div class="box">
          <h3>COMPANY</h3>
          <ul>
            <li> About </li>
            <li> Blog </li>
            <li> Pricing </li>
            <li> Affiliate </li>
            <li> Login </li>
            <li> Changelog </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
