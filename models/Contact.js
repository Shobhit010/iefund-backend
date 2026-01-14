import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    linkedin: { type: String, required: true },
    companyName: { type: String, required: true },
    sector: { type: String, required: true },
    problemGap: { type: String, required: true },
    solution: { type: String, required: true },
    deckLink: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Contact', contactSchema);
