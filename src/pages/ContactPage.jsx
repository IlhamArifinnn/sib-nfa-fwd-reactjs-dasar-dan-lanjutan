import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Terima kasih! Pesan Anda telah dikirim.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">Contact Us</h2>
          <p className="lead text-muted">
            We're here to answer your questions and listen to your feedback
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Information */}
          <div className="col-lg-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold mb-4">Contact Information</h5>

                {/* Address */}
                <div className="mb-4">
                  <h6 className="text-primary fw-bold mb-2">📍 Address</h6>
                  <p className="text-muted small">
                    Jl. Kesana Kemari No. 123
                    <br />
                    Jakarta Selatan, 12345
                  </p>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <h6 className="text-primary fw-bold mb-2">📞 Phone</h6>
                  <p className="text-muted small">
                    <a href="tel:+62212345678" className="text-decoration-none">
                      +62 (21) 2345-678
                    </a>
                  </p>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <h6 className="text-primary fw-bold mb-2">✉️ Email</h6>
                  <p className="text-muted small">
                    <a
                      href="mailto:info@company.com"
                      className="text-decoration-none"
                    >
                      info@company.com
                    </a>
                  </p>
                </div>

                {/* Business Hours */}
                <div>
                  <h6 className="text-primary fw-bold mb-2">
                    🕒 Jam Operasional
                  </h6>
                  <p className="text-muted small">
                    Senin - Jumat: 09:00 - 18:00
                    <br />
                    Sabtu: 09:00 - 14:00
                    <br />
                    Minggu: Tutup
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4">Send a Message</h5>

                <form onSubmit={handleSubmit}>
                  {/* Name & Email Row */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">
                        Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">
                        Email
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        required
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject your message"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="mb-4">
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="btn btn-primary w-100">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactPage;
