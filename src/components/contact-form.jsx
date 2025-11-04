
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
} from "react-icons/fa";

export function ContactForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
  });

  const [submitStatus, setsubmitStatus] = useState("Send Message");

  function HandleformSubmit(e) {
    e.preventDefault();
    setsubmitStatus("Sending...");

    const formUrl =
      "https://docs.google.com/forms/d/e/1FAIpQLSetBCRgiGWp-0nacdTZNCbcjlXkpxIVdfvuCBykvD8eKyDLeQ/formResponse";

    const formBody = new FormData();
    formBody.append("entry.2071594157", formData.username);
    formBody.append("entry.405296483", formData.email);
    formBody.append("entry.2147018769", formData.message);

    fetch(formUrl, {
      method: "POST",
      mode: "no-cors",
      body: formBody,
    })
      .then(() => {
        setsubmitStatus("Sent!");
        setFormData({ username: "", email: "", message: "" });
          setTimeout(() => setsubmitStatus("Send Message"), 3000);
      })
      .catch((error) => {
        setsubmitStatus("Error!");
        console.error(error);
      });
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <footer className="footer">
      <h1 data-aos="slide-up" className="contactme-heading">
        Contact Me
      </h1>

      <div id="contact-form" data-aos="slide-up" className="contact-section">
        <form onSubmit={HandleformSubmit} className="contact-form">
          <input
            type="text"
            className="input-field"
            placeholder="Your Name"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            required
          />
          <input
            value={formData.email}
            name="email"
            type="email"
            className="input-field"
            placeholder="Your Email"
            onChange={handleInputChange}
            required
          />
          <textarea
            value={formData.message}
            onChange={handleInputChange}
            name="message"
            rows={6}
            className="input-field"
            placeholder="Your Message"
            required
          ></textarea>
          <button type="submit" className="send-btn">
            {submitStatus}
          </button>
        </form>

        <div data-aos="fade-left" className="contact-info">
          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon" />
            <h4>Lahore, Pakistan</h4>
          </div>

          <div className="info-item">
            <FaPhoneAlt className="contact-icon" />
            <h4>0301-9895779</h4>
          </div>

          <div className="info-item">
            <FaEnvelope className="contact-icon" />
            <h4>hashirghias8@gmail.com</h4>
          </div>

          <div className="info-item">
            <FaLinkedin className="contact-icon" />
            <a
              href="https://www.linkedin.com/in/hashir-ghias/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <h4 className="linkedin-text">LinkedIn</h4>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
