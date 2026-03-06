import './AttractionsPreview.css';

import { Link } from 'react-router-dom';

import chocolateFactory from '../../assets/ChocolateFactoryAraku.png';
import padmapuramGardens from '../../assets/PadmapuramGardensAraku.png';

const attractions = [
    {
        title: 'Araku Chocolate Factory',
        image: chocolateFactory,
    },
    {
        title: 'Padmapuram Botanical Gardens',
        image: padmapuramGardens,
    },
];

const AttractionsPreview = () => {
    return (
        <section className="attractions-section">
            <h2 className="attractions-title">Explore Around Araku</h2>
            <div className="attractions-divider"></div>

            <div className="attractions-grid">
                {attractions.map((item, index) => (
                    <div className="attraction-card" key={index}>
                        <img src={item.image} alt={item.title} />
                        <p className="attraction-name">{item.title}</p>
                    </div>
                ))}
            </div>

            <Link to="/attractions" className="attractions-btn">
                View All Attractions
            </Link>
        </section>
    );
};

export default AttractionsPreview;
