const express = require('express');
const router = express.Router();
const sendContactMail = require('../services/mailer');

router.post('/', async (req, res) => {
    try {
        const { name, phone } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Name and phone are required',
            });
        }

        const result = await sendContactMail(req.body);
        console.log('MAIL FUNCTION CALLED SUCCESSFULLY');

        res.json({
            success: true,
            message: 'Message sent successfully',
        });
    } catch (error) {
        console.error('Mail error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send message',
        });
    }
});

module.exports = router;
