import './Amenities.css';

const rowOne = [
    { icon: 'bi-wifi', label: 'WIFI' },
    { icon: 'bi-p-circle', label: 'PARKING' },
    { icon: 'bi-fire', label: 'CAMPFIRE' },
    { icon: 'bi-tree', label: 'SCENIC OUTLOOK' },
];

const rowTwo = [
    { icon: 'bi-bell', label: 'ROOM SERVICE' },
    { icon: 'bi-cup-hot', label: 'RESTAURANT' },
    { icon: 'bi-controller', label: 'PLAY AREA FOR CHILDREN' },
];

const Amenities = () => {
    return (
        <section className="amenities-preview">
            <h2 className="section-title">Our Amenities</h2>
            <div className="section-divider"></div>

            <div className="amenities-row row-one">
                {rowOne.map((item, i) => (
                    <div className="amenity" key={i}>
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="amenities-row row-two">
                {rowTwo.map((item, i) => (
                    <div className="amenity" key={i}>
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Amenities;
