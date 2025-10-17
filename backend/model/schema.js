import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    category: { type: String, required: true, enum: ['Design', 'Development', 'Marketing', 'Other'] },
    location: { type: String, required: true },
    description: { type: String, required: true },
    datePosted: { type: Date, default: Date.now }
});

const job = mongoose.model("Job", JobSchema);

export default job;