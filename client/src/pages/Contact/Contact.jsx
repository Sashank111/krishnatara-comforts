import './Contact.css';
import { useState } from 'react';

export default function Contact() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await fetch('http://localhost:5001/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            alert('Message sent successfully!');
            setForm({ name: '', phone: '', email: '', message: '' });
        } catch (err) {
            alert('Failed to send message. Please try again.');
        }
    };

    return (
        <main className="contact-page">
            {/* HEADER */}
            <section className="contact-header">
                <h1>Contact & Book Your Stay</h1>
                <p>Plan your visit to Araku with ease</p>
            </section>

            {/* FORM */}
            <section className="contact-wrapper single">
                <form className="contact-form" onSubmit={handleSubmit}>
                    <label>
                        Full Name
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Phone Number
                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Email (optional)
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Message (optional)
                        <textarea
                            name="message"
                            rows="4"
                            value={form.message}
                            onChange={handleChange}
                        />
                    </label>

                    <button type="submit" className="primary-btn">
                        Send Message
                    </button>

                    {/* WHATSAPP CTA WITH MESSAGE EMBEDDED */}
                    <a
                        href="https://wa.me/9390901929?text=Hello%20Krishnatara%20Comforts%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay."
                        target="_blank"
                        rel="noreferrer"
                        className="whatsapp-btn"
                    >
                        Chat with us on WhatsApp
                    </a>
                </form>
            </section>

            {/* MAP */}
            <section className="map-section">
                <h2>Find Us at 📍</h2>

                <div className="map-box">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3787.2981472634474!2d82.87249967524349!3d18.333677682723994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3a4ae4d31a6bbf%3A0xab1e3f46d6b9d1c4!2sKrishna%20Tara%20Comforts!5e0!3m2!1sen!2sin!4v1767721062548!5m2!1sen!2sin"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Krishna Tara Comforts Location"
                    ></iframe>
                </div>
            </section>
        </main>
    );
}
