import React, { useState } from "react";
import "./Contact.css";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");
    setIsError(false);

    try {
      const response = await fetch(
        "https://brevo-email-backend-1oa7.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Message send nahi hua. Please try again."
        );
      }

      setStatus(data.message || "Message successfully sent!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setIsError(true);
      setStatus(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg-glow"></div>

      <div className="contact-container">
        {/* Left Column: Contact Information */}
        <div className="contact-info-side">
          <h2 className="contact-title">Get In Touch</h2>

          <p className="contact-description">
            Have a project in mind or want to chat? Reach out to me
            directly or drop a message!
          </p>

          <div className="contact-details">
            {/* Name */}
            <div className="contact-item-row">
              <div className="contact-icon-box">
                <svg
                  style={{ width: "1.25rem", height: "1.25rem" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>

              <div className="contact-text-box">
                <span className="contact-text-label">Name</span>
                <span className="contact-text-value">Amit Kumar</span>
              </div>
            </div>

            {/* Email */}
            <div className="contact-item-row">
              <div className="contact-icon-box">
                <svg
                  style={{ width: "1.25rem", height: "1.25rem" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <div className="contact-text-box">
                <span className="contact-text-label">Email</span>
                <a
                  href="mailto:amitkumar.in53@gmail.com"
                  className="contact-text-value"
                  style={{ transition: "color 0.3s" }}
                >
                  amitkumar.in53@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="contact-item-row">
              <div className="contact-icon-box">
                <svg
                  style={{ width: "1.25rem", height: "1.25rem" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>

              <div className="contact-text-box">
                <span className="contact-text-label">Phone No</span>
                <a
                  href="tel:+917379261713"
                  className="contact-text-value"
                  style={{ transition: "color 0.3s" }}
                >
                  +91 7379261713
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="contact-item-row">
              <div className="contact-icon-box">
                <svg
                  style={{ width: "1.25rem", height: "1.25rem" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>

              <div className="contact-text-box">
                <span className="contact-text-label">Address</span>
                <span className="contact-text-value">
                  Lucknow, Uttar Pradesh, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form with Brevo Backend */}
        <div className="contact-form-side">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Amit"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Your Email
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="example@email.com"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Type your message here..."
                className="form-input form-textarea"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                maxLength={5000}
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit-btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`contact-status ${isError ? "error" : "success"}`}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
