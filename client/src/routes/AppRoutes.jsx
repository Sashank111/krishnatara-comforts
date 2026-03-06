import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

import Home from '../pages/Home';
import Gallery from '../pages/Gallery/Gallery';
import Attractions from '../pages/Attractions/Attractions';
import Contact from '../pages/Contact/Contact';

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/attractions" element={<Attractions />} />
                <Route path="/contact" element={<Contact />} />
            </Route>
        </Routes>
    );
}
