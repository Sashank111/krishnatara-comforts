import './Gallery.css';
import { Link } from 'react-router-dom';

import banner from '../../assets/gallery_banner.jpg';

import img1 from '../../assets/gallery-1.png';
import img2 from '../../assets/gallery-2.png';
import img3 from '../../assets/gallery-3.png';
import img4 from '../../assets/gallery-4.png';
import img5 from '../../assets/gallery-5.jpeg';
import img6 from '../../assets/gallery-6.jpg';
import img7 from '../../assets/gallery-12.jpeg';
import img9 from '../../assets/gallery-9.jpeg';
import img10 from '../../assets/gallery-10.jpeg';
import img11 from '../../assets/gallery-11.jpeg';

const images = [
    { src: img1, label: 'Garden' },
    { src: img2, label: 'Garden Flowers' },
    { src: img3, label: 'Resort' },
    { src: img4, label: 'Garden' },
    { src: img5, label: 'Photo Area and View Platform' },
    { src: img6, label: 'Moon Rise' },
    { src: img7, label: 'Parking' },
    { src: img9, label: 'Cultural Dance - DHIMSA' },
    { src: img10, label: 'Celebrations' },
    { src: img11, label: 'Evening Vibes' },
];

export default function Gallery() {
    return (
        <div className="gallery-page">
            {/* Banner */}
            <div
                className="gallery-banner"
                style={{ backgroundImage: `url(${banner})` }}
            >
                <h1>Scenes from Our Peaceful Retreat</h1>
                <p>
                    A glimpse into our cozy rooms, lush gardens, and serene
                    surroundings.
                </p>
            </div>

            {/* Gallery Grid */}
            <div className="gallery-grid">
                {images.map((img, index) => (
                    <div className="gallery-card" key={index}>
                        <img src={img.src} alt={img.label} />
                        <span>{img.label}</span>
                    </div>
                ))}
            </div>

            {/* CTA → Contact Page */}
            <Link to="/contact" className="gallery-btn">
                Contact Us & Book Your Stay
            </Link>
        </div>
    );
}
