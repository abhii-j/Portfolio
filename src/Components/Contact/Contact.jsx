import React from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import call_icon from "../../assets/call_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import { toast } from "react-toastify";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "396e2015-9531-49fa-acfe-b869f6cbf768");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      toast.error("Submission Failed. Try Again.");
    }
  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in Touch</h1>
        <img src={theme_pattern} alt="theme pattern" />
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's Talk</h1>
          <p>
            Feel free to reach out for collaborations, freelance opportunities, or just to connect.
            I'm always open to discussing new ideas or projects!
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="email icon" />
              <p><a href="mailto:abhishek@gmail.com">abhishek@gmail.com</a></p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="call icon" />
              <p><a href="tel:+91798756757">+91 79875 6757</a></p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="location icon" />
              <p>Maharashtra, India</p>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="contact-right">
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />

          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Type your message here..."
            rows="8"
            required
          ></textarea>

          <button type="submit" disabled={result === "Sending...."}>
            {result === "Sending...." ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
