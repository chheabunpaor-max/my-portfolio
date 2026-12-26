import React from 'react'
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Phone, MapPin, Mail} from "lucide-react"
import "../css/Contacts.css";
const Contacts = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await emailjs.send(
        "service_2d9jjse",
        "template_p152j8q",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        {
          publicKey: "QqO8YLto5C4RzpVjj",
          limitRate: {
            id: "portfolio-contact",
            throttle: 60000,
          },
        }
      );

      setStatus("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
  console.error("Status:", error?.status);
  console.error("Text:", error?.text);

  setStatus(
    `Failed: ${error?.text || error?.message || "Unknown error"}`
     );
    }
  }

  return (
    <section id="Contact" className="contact-section">

      <div className="Container-Contact">
        <h2> Contacts </h2>

        <p>I'm always excited to connect with people, explore new opportunities, and take on interesting challenges.

          I'm currently developing my skills in React, C#, ASP.NET Core, and database development, and I'm eager to apply what I learn to real-world projects. Whether you have a job opportunity, a project idea, or simply want to connect, I'd love to hear from you.

          Have a project in mind or an opportunity to share?

          Feel free to reach out. I'll do my best to get back to you as soon as possible. <br /> <Phone size={20}/> Phone: +855 16 990 512 <br /> <MapPin size={20} /> Location: Phnom Penh</p>
          <h3> <Mail size={20} /> Send me message via mail</h3>

          <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="6"
        />

        <button type="submit">Send Message</button>
        <p>{status}</p>
      </form>

      </div>

      
    </section>
  )
}

export default Contacts
