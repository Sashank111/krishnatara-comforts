const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    },
});

async function sendContactMail(data) {
    try {
        const { name, phone, email, message, checkIn, checkOut, guests } = data;

        const mailOptions = {
            from: `"Krishnatara Website" <${process.env.MAIL_USER}>`,
            to: process.env.RECEIVER_EMAIL,
            subject: '📩 New Booking / Contact Request',
            html: `
                <h2>New Enquiry Received</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Email:</strong> ${email || 'Not provided'}</p>
                <p><strong>Message:</strong> ${message || '—'}</p>
            `,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('MAIL SENT:', info.response);

        return info;
    } catch (err) {
        console.error('NODEMAILER ERROR FULL:', err);
        throw err; // VERY IMPORTANT
    }
}

module.exports = sendContactMail;
