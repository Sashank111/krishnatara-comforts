import Hero from '../components/Hero/Hero';
import Rooms from '../components/Rooms/Rooms';
import GalleryPreview from '../components/GalleryPreview/GalleryPreview';
import AttractionsPreview from '../components/AttractionsPreview/AttractionsPreview';
import Amenities from '../components/Amenities/Amenities';
import Reviews from '../components/Reviews/Reviews';

const Home = () => {
    return (
        <>
            <Hero />
            <Rooms />
            <GalleryPreview />
            <AttractionsPreview />
            <Amenities />
            <Reviews />
        </>
    );
};

export default Home;
