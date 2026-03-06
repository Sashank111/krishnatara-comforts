import './Attractions.css';
import { Link } from 'react-router-dom';

// Banner
import banner from '../../assets/attractions-banner.png';

// Attractions images (MATCHING FILE NAMES EXACTLY)
import chocolateFactory from '../../assets/chocolate-factory.png';
import padmapuram from '../../assets/padmapuram-gardens.png';
import tribalMuseum from '../../assets/tribal-museum-araku.png';
import coffeeMuseum from '../../assets/coffee-museum.png';
import ranajilleda from '../../assets/ranajilleda-waterfalls.png';
import arakuPinery from '../../assets/araku-pinery.png';
import girigrama from '../../assets/girigrama-darshini.png';
import madagada from '../../assets/madagada-view-point.png';
import chaparai from '../../assets/chepa-rai-waterfalls.png';
import sankarametta from '../../assets/sankarametta-wooden-bridge.png';
import galikonda from '../../assets/galikonda-viewpoint.png';
import katiki from '../../assets/katiki-waterfalls.png';
import tatiguda from '../../assets/tatiguda-waterfalls.png';
import borra from '../../assets/borra-caves.png';

const attractions = [
    {
        title: 'Chocolate Factory',
        distance: '900 m from Krishnatara',
        description:
            'A local favorite where you can watch the chocolate-making process and buy fresh, handmade chocolates.',
        image: chocolateFactory,
    },
    {
        title: 'Padmapuram Garden',
        distance: '1 km from Krishnatara',
        description:
            'Historical botanical gardens featuring rare flowers, orchards, and charming hanging cottages (tree houses).',
        image: padmapuram,
    },
    {
        title: 'Tribal Museum Araku',
        distance: '1.5 km from Krishnatara',
        description:
            'Showcases the rich culture and heritage of indigenous tribes with exhibits on traditional costumes, tools, and art.',
        image: tribalMuseum,
    },
    {
        title: 'Coffee Museum',
        distance: '1.7 km from Krishnatara',
        description:
            'A must-visit for coffee lovers to learn about the history of coffee in the region and sample local Arabica brews.',
        image: coffeeMuseum,
    },
    {
        title: 'Ranajilleda Waterfalls',
        distance: '~5.2 km from Krishnatara',
        description:
            'A serene and less crowded waterfall perfect for a short trek and enjoying nature in its raw form.',
        image: ranajilleda,
    },
    {
        title: 'Araku Pinery',
        distance: '6.3 km from Krishnatara',
        description:
            'A scenic pine plantation that offers a cool, shaded environment and is a popular spot for photography.',
        image: arakuPinery,
    },
    {
        title: 'Girigrama Darshini',
        distance: '8.2 km from Krishnatara',
        description:
            'An ethnic village concept that provides a glimpse into the rural lifestyle and traditional architecture of the valley.',
        image: girigrama,
    },
    {
        title: 'Madagada View Point',
        distance: '~10.3 km from Krishnatara',
        description:
            'Famous for its breathtaking sunrise views where you can see clouds floating below the mountain peaks.',
        image: madagada,
    },
    {
        title: 'Chaparai Waterfalls',
        distance: '~11.9 km from Krishnatara',
        description:
            'A picturesque spot with slanted rocky surfaces where water flows gently, often used as a popular film shooting location.',
        image: chaparai,
    },
    {
        title: 'Sankarametta Wooden Bridge',
        distance: '14 km from Krishnatara',
        description:
            'A 120-meter-long wooden bridge (Aranya) and nature trail through coffee plantations.',
        image: sankarametta,
    },
    {
        title: 'Galikonda View Point',
        distance: '~17 km from Krishnatara',
        description:
            'The highest point in the district (4,320 ft), offering a stunning bird’s-eye view of the entire valley and railway tracks.',
        image: galikonda,
    },
    {
        title: 'Katiki Waterfalls',
        distance: '~20.3 km from Krishnatara',
        description:
            'Located near Borra Caves, this stunning waterfall requires a bit of a trek or a jeep ride through lush jungle.',
        image: katiki,
    },
    {
        title: 'Tatiguda Waterfalls',
        distance: '~25 km from Krishnatara',
        description:
            'A beautiful multi-stepped waterfall surrounded by greenery, offering a peaceful escape from the main town.',
        image: tatiguda,
    },
    {
        title: 'Borra Caves',
        distance: '37 km from Krishnatara',
        description:
            'One of the largest and deepest caves in India, featuring fascinating stalactite and stalagmite formations.',
        image: borra,
    },
];

export default function Attractions() {
    return (
        <main className="attractions-page">
            {/* Banner */}
            <section
                className="attractions-banner"
                style={{ backgroundImage: `url(${banner})` }}
            >
                <div className="banner-overlay">
                    <h1>Explore Around Araku</h1>
                    <p>
                        Waterfalls, viewpoints, culture, coffee plantations and
                        unforgettable local experiences.
                    </p>
                </div>
            </section>

            {/* Attractions Grid */}
            <section className="attractions-grid">
                {attractions.map((item, index) => (
                    <div className="attraction-card" key={index}>
                        <img src={item.image} alt={item.title} />
                        <div className="card-content">
                            <h3>{item.title}</h3>
                            <span>{item.distance}</span>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA */}
            <section className="attractions-cta">
                <Link to="/contact" className="gallery-btn">
                    Contact Us & Plan Your Trip
                </Link>
            </section>
        </main>
    );
}
