import './Rooms.css';

import { Link } from 'react-router-dom';

import tripleBed from '../../assets/3bedAcDeluxe.png';
import doubleDeluxe from '../../assets/2bedAcDeluxe.png';
import doubleStandard from '../../assets/2bedStandardAc.png';

const rooms = [
    {
        title: 'Triple-Bed Deluxe Room',
        price: '₹4,000 / night',
        image: tripleBed,
    },
    {
        title: 'Double-Bed De. Room',
        price: '₹3,500 / night',
        image: doubleDeluxe,
    },
    {
        title: 'Double-Bed St. Room',
        price: '₹2,000 / night',
        image: doubleStandard,
    },
];

const Rooms = () => {
    return (
        <section className="rooms-section">
            <h2 className="rooms-title">Stay in Comfort & Elegance</h2>
            <div className="rooms-divider"></div>

            <div className="rooms-grid">
                {rooms.map((room, index) => (
                    <div className="room-card" key={index}>
                        <img src={room.image} alt={room.title} />

                        <h3>{room.title}</h3>
                        <p className="price">{room.price}</p>

                        <div className="amenities">
                            <i className="bi bi-wifi"></i>
                            <i className="bi bi-tv"></i>
                            <i className="bi bi-snow"></i>
                            <i className="bi bi-droplet-half"></i>
                        </div>

                        <Link to="/contact" className="room-btn">
                            Contact Us
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Rooms;
