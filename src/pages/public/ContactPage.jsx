import React, { useState } from 'react';
import { useNotifications } from '../../context/NotificationContext.jsx';
import { validateEmail, validateRequired } from '../../utils/validators.js';

export const ContactPage = () => {
  const { showToast } = useNotifications();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const nameErr = validateRequired(formData.name, 'Full name');
    if (nameErr) newErrors.name = nameErr;

    const emailErr = validateEmail(formData.email);
    if (emailErr) newErrors.email = emailErr;

    const msgErr = validateRequired(formData.message, 'Message content');
    if (msgErr) newErrors.message = msgErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please correct the errors in the form.', 'danger');
      return;
    }

    setSubmitting(true);
    await new Promise(r => setTimeout(r, 600));
    setSubmitting(false);
    setSubmitted(true);
    showToast('Your message has been sent successfully! Our support team will get back to you within 24 hours.', 'success', 'Message Sent');
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="badge bg-teal-subtle text-teal border px-3 py-2 rounded-pill fw-semibold mb-3">
            Get In Touch
          </span>
          <h1 className="fw-extrabold text-dark display-5 mb-2">Contact YJK Portal Support</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Have questions about posting a job, account verification, or recruitment partnerships? We are here to help.
          </p>
        </div>

        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card p-4 p-md-5 border rounded-3 bg-white shadow-xs">
              <h4 className="fw-bold text-dark mb-4">Send Us a Message</h4>

              {submitted && (
                <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  <strong>Thank you!</strong> Your message has been received. Our advisory team will respond shortly.
                  <button type="button" className="btn-close" onClick={() => setSubmitted(false)} aria-label="Close"></button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="contactName">Your Name <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      id="contactName"
                      name="name"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g. Ramesh Patel"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="contactEmail">Email Address <span className="text-danger">*</span></label>
                    <input
                      type="email"
                      id="contactEmail"
                      name="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="e.g. ramesh@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="contactSubject">Subject</label>
                    <select
                      id="contactSubject"
                      name="subject"
                      className="form-select"
                      value={formData.subject}
                      onChange={handleChange}
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Employer Account Verification">Employer Account Verification</option>
                      <option value="Job Listing Report / Moderation">Job Listing Report / Moderation</option>
                      <option value="Billing & Enterprise Subscriptions">Billing & Enterprise Subscriptions</option>
                      <option value="Technical Bug Report">Technical Bug Report</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="contactMessage">Your Message <span className="text-danger">*</span></label>
                    <textarea
                      id="contactMessage"
                      name="message"
                      rows="5"
                      className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                      placeholder="Please explain how we can assist you..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                    {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn btn-yjk-primary px-4 py-2 fw-semibold"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Sending message...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-send-fill me-1"></i> Send Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Details & Info Sidebar */}
          <div className="col-lg-5">
            <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
              <h5 className="fw-bold text-dark mb-4">Direct Contact Channels</h5>

              <div className="d-flex align-items-start gap-3 mb-4">
                <div className="rounded p-2 text-primary bg-primary-subtle-custom fs-5">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-1">Email Support</h6>
                  <p className="text-muted small mb-0">support@yjkportal.com</p>
                  <p className="text-muted small mb-0">enterprise@yjkportal.com</p>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3 mb-4">
                <div className="rounded p-2 text-teal bg-teal-subtle fs-5">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-1">Phone Advisory</h6>
                  <p className="text-muted small mb-0">+91 (80) 4123-8900 (Mon - Fri, 9am - 6pm IST)</p>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3">
                <div className="rounded p-2 text-success bg-success-subtle fs-5">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-1">Headquarters</h6>
                  <p className="text-muted small mb-0">
                    YJK Technology Tower, Outer Ring Road, Bellandur, Bangalore, Karnataka 560103, India
                  </p>
                </div>
              </div>
            </div>

            {/* Quick FAQ summary */}
            <div className="bg-light p-4 rounded-3 border">
              <h6 className="fw-bold text-dark mb-3">Frequently Asked Questions</h6>
              <div className="accordion accordion-flush" id="faqAccordion">
                <div className="accordion-item bg-transparent">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed px-0 bg-transparent small fw-semibold text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                      Is applying to jobs free for candidates?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body px-0 small text-muted">
                      Yes, YJK Job Portal is 100% free for all job seekers. We never charge candidates for job applications.
                    </div>
                  </div>
                </div>

                <div className="accordion-item bg-transparent">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed px-0 bg-transparent small fw-semibold text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                      How long does employer verification take?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body px-0 small text-muted">
                      Employer verification is usually completed within 1 to 2 business days upon submitting corporate registration records.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
