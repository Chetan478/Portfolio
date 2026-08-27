import { useState, type FormEvent } from "react";

function Contact(){
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitted(true);

    event.currentTarget.reset();

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">
        <div className="section-heading">
          <p>Get In Touch</p>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's talk.</h3>

            <p>
              Have a project idea, internship opportunity or just want to
              connect? Feel free to send me a message.
            </p>

            <div className="contact-item">
              <span>✉</span>
              <div>
                <small>Email</small>
                <p>your-email@example.com</p>
              </div>
            </div>

            <div className="contact-item">
              <span>⌘</span>
              <div>
                <small>GitHub</small>
                <p>github.com/Chetan478</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn primary-btn submit-btn">
              Send Message →
            </button>

            {submitted && (
              <p className="success-message">
                Thanks! Your message has been submitted.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;