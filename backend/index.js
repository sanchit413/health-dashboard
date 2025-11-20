
const express = require('express');
const cors = require('cors');




const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend working!');
});

app.get('/api/vitals/user1', (req, res) => {
    res.json({
        heartRate: 72,
        sleepHours: 7,
        steps: 6500,
        stress: 4,
        systolicBP: 120,
        diastolicBP: 80
    });
});

app.listen(5000, '0.0.0.0', () => {
    console.log('Server running on http://localhost:5000');
});
