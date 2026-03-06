import './Footer.css';
import {
    GeoAlt,
    Telephone,
    Envelope,
    Whatsapp,
    Instagram,
} from 'react-bootstrap-icons';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                {/* Left */}
                <div className="footer-col">
                    <p className="footer-tagline">
                        Your peaceful retreat in Araku Valley.
                    </p>

                    <div className="footer-item">
                        <GeoAlt />
                        <a
                            href="https://maps.app.goo.gl/MMMK7H9KCmipdW6u5"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Araku Valley, Garden Road, Padmapuram,
                            <br />
                            Vizag, Andhra Pradesh 531149
                        </a>
                    </div>

                    <div className="footer-item">
                        <Telephone />
                        <a href="tel:+919390901929">+91 93909 01929</a>
                    </div>

                    <div className="footer-item">
                        <Envelope />
                        <a href="mailto:message.sktc@gmail.com">
                            message.sktc@gmail.com
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div className="footer-divider" />

                {/* Right */}
                <div className="footer-col">
                    <p className="footer-heading">
                        Reach out — we’d love to host you
                    </p>

                    <div className="footer-item">
                        <Telephone />
                        <a href="tel:+919390901929">Phone</a>
                    </div>

                    <div className="footer-item">
                        <Whatsapp />
                        <a
                            href="https://wa.me/919390901929"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Whatsapp
                        </a>
                    </div>

                    <div className="footer-item">
                        <Instagram />
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Instagram
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                <h2>
                    <span>SRI</span> KRISHNATARA COMFORTS
                </h2>
                <p>Designed and developed by ash</p>
            </div>
        </footer>
    );
};

export default Footer;
