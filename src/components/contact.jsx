function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title" data-aos="fade-up">Get In Touch</h2>
      <p className="contact-subtitle" data-aos="fade-up" data-aos-delay="100">
        I'm currently open to new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
      </p>

      <div className="contact-grid" data-aos="fade-up" data-aos-delay="200">

        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">📧</span>
            <div>
              <h4>Email</h4>
              <a href="mailto:ahmedabdulrhman17@yahoo.com">ahmedabdulrhman17@yahoo.com</a>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <h4>Location</h4>
              <p>Cairo, Egypt</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">💼</span>
            <div>
              <h4>LinkedIn</h4>
              <a href="https://linkedin.com/in/ahmedabdulrhman" target="_blank" rel="noreferrer">
                linkedin.com/in/ahmedabdulrhman
              </a>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">🐙</span>
            <div>
              <h4>GitHub</h4>
              <a href="https://github.com/ahmedabdulrhman" target="_blank" rel="noreferrer">
                github.com/ahmedabdulrhman
              </a>
            </div>
          </div>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="Your message..."></textarea>
          </div>
          <button type="submit" className="btn">Send Message</button>
        </form>

      </div>
    </section>
  );
}

export default Contact;