import './GalleryPreview.css';
import { Link } from 'react-router-dom';

import img1 from '../../assets/GalleryPreview-1.png';
import img2 from '../../assets/GalleryPreview-2.png';
import img3 from '../../assets/GalleryPreview-3.jpeg';

const GalleryPreview = () => {
    return (
        <section className="gallery-preview">
            <h2 className="gallery-title">Moments from Sri Krishnatara</h2>

            <p className="gallery-subtitle">
                A glimpse of our rooms, views, gardens and surroundings.
            </p>

            <div className="gallery-divider"></div>

            <div className="gallery-grid">
                <div className="gallery-card">
                    <img src={img1} alt="Garden view" />
                </div>

                <div className="gallery-card">
                    <img src={img2} alt="Resort pathway" />
                </div>

                <div className="gallery-card">
                    <img src={img3} alt="Night ambience" />
                </div>
            </div>

            <Link to="/gallery" className="gallery-btn">
                View Gallery
            </Link>
        </section>
    );
};

export default GalleryPreview;
