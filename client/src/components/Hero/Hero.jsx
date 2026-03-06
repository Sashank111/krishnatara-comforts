import './Hero.css';
import heroImage from '../../assets/hero banner.png';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section
            className="hero"
            style={{
                backgroundImage: `url(${heroImage})`,
            }}
        >
            <div className="hero-content">
                <h1>Your peaceful retreat in Araku Valley.</h1>
                <p>Experience serene luxury in the heart of nature.</p>

                <Link to="/contact" className="hero-btn">
                    Contact Us &amp; Book Your Stay
                </Link>
            </div>
        </section>
    );
};

export default Hero;
