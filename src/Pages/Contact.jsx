import React, { useState } from 'react';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock
} from 'react-icons/fa';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <>
      <section className="page-banner contact-banner">
        <div className="container text-center">
          <span>GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>We would love to hear from you.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-subtitle">CONTACT US</span>
            <h2 className="section-title">Let's Talk With Us</h2>
          </div>

          <div className="row g-4">

            <div className="col-lg-5">

              <div className="contact-info-card">
                <h3>Get In Touch</h3>
                <p>
                  Have a question or want to reserve a table?
                  Contact us today.
                </p>

                <div className="contact-detail">
                  <FaMapMarkerAlt />
                  <div>
                    <h5>Our Location</h5>
                    <p>Karachi, Pakistan</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <FaPhone />
                  <div>
                    <h5>Phone Number</h5>
                    <p>+92 300 1234567</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <FaEnvelope />
                  <div>
                    <h5>Email Address</h5>
                    <p>info@sartest.com</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <FaClock />
                  <div>
                    <h5>Opening Hours</h5>
                    <p>10 AM - 11 PM</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="col-lg-7">
              <div className="contact-form-card">

                <h3>Send Us A Message</h3>

                {success && (
                  <div className="alert alert-success">
                    Thank you! Your message has been submitted.
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Your Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      placeholder="Subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <textarea
                      name="message"
                      className="form-control"
                      rows="6"
                      placeholder="Write Your Message"
                      value={form.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn sar-btn">
                    SEND MESSAGE
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;