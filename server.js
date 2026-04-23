const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

// 👇 YAHI PAR APNA DATA SHIFT KARNA HAI (script.js se copy)
const educationData = [
    { country: 'USA', literacy: 99.0, budget: 6.1, digital: 91.8, status: 'High' },
    { country: 'Finland', literacy: 99.0, budget: 6.4, digital: 97.1, status: 'High' },
    { country: 'UK', literacy: 99.0, budget: 5.4, digital: 94.8, status: 'High' },
    { country: 'Canada', literacy: 99.0, budget: 5.5, digital: 96.5, status: 'High' },
    { country: 'Germany', literacy: 99.0, budget: 4.8, digital: 89.8, status: 'High' },
    { country: 'South Korea', literacy: 98.8, budget: 5.1, digital: 96.2, status: 'High' },
    { country: 'Japan', literacy: 99.0, budget: 3.6, digital: 93.3, status: 'High' },
    { country: 'China', literacy: 96.8, budget: 4.0, digital: 70.3, status: 'Medium' },
    { country: 'Russia', literacy: 99.7, budget: 3.7, digital: 85.0, status: 'Medium' },
    { country: 'Brazil', literacy: 93.2, budget: 6.0, digital: 75.2, status: 'Medium' },
    { country: 'Mexico', literacy: 95.2, budget: 4.3, digital: 70.1, status: 'Medium' },
    { country: 'South Africa', literacy: 87.0, budget: 6.2, digital: 56.2, status: 'Medium' },
    { country: 'India', literacy: 77.7, budget: 4.5, digital: 43.0, status: 'Medium' },
    { country: 'Indonesia', literacy: 96.0, budget: 2.8, digital: 53.7, status: 'Medium' },
    { country: 'Argentina', literacy: 99.0, budget: 5.5, digital: 80.0, status: 'Medium' },
    { country: 'Egypt', literacy: 71.2, budget: 3.8, digital: 57.3, status: 'Medium' },
    { country: 'Kenya', literacy: 81.5, budget: 5.3, digital: 22.5, status: 'Low' },
    { country: 'Nigeria', literacy: 62.0, budget: 1.2, digital: 36.0, status: 'Low' },
    { country: 'Pakistan', literacy: 58.0, budget: 2.5, digital: 21.0, status: 'Low' },
    { country: 'Australia', literacy: 99.0, budget: 5.8, digital: 88.0, status: 'High' }
];

// API bana
app.get("/countries", (req, res) => {
    res.json(educationData);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});