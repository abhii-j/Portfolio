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
    console.log("gggg");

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
    }
  };

  return (
    <div className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Expedita
            voluptatum hic reiciendis id aspernatur perspiciatis. Lorem ipsum
            dolor sit amet consectetur adipisicing elit. Quisquam, quod.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" />
              <p>abhishe@gamail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" />
              <p>+91-798756757</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <p>CV, THG HJHHHHHHHJ</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="">Your Name</label>
          <input type="text" placeholder="enter your name" name="name" />
          <label htmlFor="">Your Email</label>
          <input type="email" placeholder="enter your email" name="email" />
          <label htmlFor="">Your Message</label>
          <textarea
            name="message"
            placeholder="Type your message here..."
            rows="8"
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
