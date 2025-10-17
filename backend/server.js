import express from "express";
import cors from "cors";
import {connectDB} from "./lib/db.js";
import Job from "./model/schema.js";
import dotenv from "dotenv";

dotenv.config();
const app = express()
const PORT = 5000;

app.use(cors({origin: "http://localhost:5173"}))
app.use(express.json()) 

//jobs return a list of all job postings
app.get('/api/jobs', async (req, res) => {
    try {
        const { category } = req.query;
        let filter = {};
        if (category && category !== 'All') {
            filter.category = category;
        }
        
        // Sort by most recent job posted
        const jobs = await Job.find(filter).sort({ datePosted: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching jobs', error: err.message });
    }
})
// Accept job submissions
app.post('/api/jobs', async (req, res) => {
    try {
        const newJob = new Job(req.body);
        await newJob.save();
        res.status(201).json(newJob);
    } catch (err) {
        // Handle validation errors (e.g., missing required fields)
        res.status(400).json({ message: 'Error submitting job', error: err.message });
    }
})
    app.listen(PORT,() => {
        console.log(`Server running on port ${PORT}`);
        connectDB();
    })
