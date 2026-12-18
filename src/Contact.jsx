import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { emailConfig } from "./Emailconfig";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        emailConfig.SERVICE_ID,
        emailConfig.TEMPLATE_ID,
        formData,
        emailConfig.PUBLIC_KEY
      );

      setStatus("Message sent successfully!");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
  console.error("EmailJS Error:", error);
  console.log("Error Status:", error.status);
  console.log("Error Text:", error.text);

  setStatus("Message failed: " + error.text);
}
    
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <h2>Contact <span>Me</span></h2>

        <p className="contact-description">
          Have an opportunity or project in mind?
          Let's connect!
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="from_name"
            placeholder="Full Name"
            value={formData.from_name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Email Address"
            value={formData.from_email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="contact-status" role="status">
              {status}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;