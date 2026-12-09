import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./Contact.css";

function Contact() {
    return (
        <section className="contact" id="contact" aria-labelledby="contact-title">
            <div className="contact-copy">
                <h2 id="contact-title">Contact</h2>
                <p>I’m looking for my first role in tech and open to collaborations or chats about AI, data, and sports.</p>
            </div>
            <div className="contact-links">
                <a className="site-button site-button-primary" href="https://www.linkedin.com/in/andrea-churchwell-669443321/" target="_blank" rel="noreferrer">
                    <FaLinkedinIn aria-hidden="true" /> LinkedIn
                </a>
                <a className="site-button" href="https://github.com/Andreachurchwell" target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden="true" /> GitHub
                </a>
            </div>
        </section>
    );
}

export default Contact;
