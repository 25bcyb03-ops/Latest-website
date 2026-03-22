require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3009;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Atlas Link Established'))
    .catch((err) => {
        console.error('❌ Database Connection Failed:');
        console.error(err.message);
    });

// Schema
const inquirySchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

// Model
const Inquiry = mongoose.model('Inquiry', inquirySchema);

// Route
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, error: "All fields required" });
        }

        console.log(`[ABHIJIT_SYS] Routing new project inquiry from: ${name}`);

        const newInquiry = new Inquiry({ name, email, message });
        await newInquiry.save();

        res.status(200).json({ success: true });

    } catch (error) {
        console.error('[CRITICAL] Failed to write to MongoDB:', error);
        res.status(500).json({ success: false });
    }
});

// Server start
app.listen(PORT, () => {
    console.log("=========================================");
    console.log("  ABHIJIT DIGITAL ARCHITECTURE ACTIVE    ");
    console.log(`  PORT: ${PORT}                          `);
    console.log(`  ACCESS: http://localhost:${PORT}       `);
    console.log("=========================================");
});
