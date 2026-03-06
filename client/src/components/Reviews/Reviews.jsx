import { useEffect } from 'react';
import './Reviews.css';

const Reviews = () => {
    useEffect(() => {
        // prevent loading the script multiple times
        if (!document.getElementById('elfsight-script')) {
            const script = document.createElement('script');
            script.src = 'https://elfsightcdn.com/platform.js';
            script.async = true;
            script.id = 'elfsight-script';
            document.body.appendChild(script);
        }
    }, []);

    return (
        <section className="reviews-preview">
            <h2 className="section-title">Guest Reviews</h2>
            <div className="section-divider"></div>

            {/* Elfsight widget container */}
            <div
                className="elfsight-app-8e7ac119-9ff8-4cd8-abbe-ebc1240b5601"
                data-elfsight-app-lazy
            ></div>
        </section>
    );
};

export default Reviews;
