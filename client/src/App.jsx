import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Footer from './components/Footer/Footer';
import Rooms from './components/Rooms/Rooms';
import GalleryPreview from './components/GalleryPreview/GalleryPreview';
import AttractionsPreview from './components/AttractionsPreview/AttractionsPreview';
import Amenities from './components/Amenities/Amenities';
import Reviews from './components/Reviews/Reviews';

function App() {
    return (
        <>
            <Header />
            <Hero />
            <Rooms />
            <GalleryPreview />
            <AttractionsPreview />
            <Amenities />
            <Reviews />
            <Footer />
        </>
    );
}

export default App;
