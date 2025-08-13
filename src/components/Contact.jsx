import Back from "./Back";
import "./Contact.css";
import contact from "../assets/contact.jpg";

export default function Contact() {
  return (
    <section className="contact mb">
      <Back
        heading1="Contact Us"
        heading2="Get Helps & Friendly Support"
        image={contact}
      />
      <div className="container">
        <form className="shadow contact-form">
          <h4>Fillup The Form</h4> <br />
          <div>
            <input type="text" placeholder="Name" fdprocessedid="8kt2cq" />
            <input type="text" placeholder="Email" fdprocessedid="tjyj6" />
          </div>
          <input type="text" placeholder="Subject" fdprocessedid="6rrfip" />
          <textarea cols="30" rows="10"></textarea>
          <button fdprocessedid="pz0ndm">Submit Request</button>
        </form>
      </div>
    </section>
  );
}
