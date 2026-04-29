const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

const config = JSON.parse(fs.readFileSync('config.json', 'utf8'));
const version = fs.readFileSync('version.txt', 'utf8').trim();

if (config.mode === 'mode1') {
    app.use(cors());
}

app.use((req, res, next) => {
    if (config.mode === 'csp-strict') {
        res.setHeader('Content-Security-Policy', "default-src 'self'");
    } else if (config.mode === 'csp-balanced') {
        res.setHeader(
            'Content-Security-Policy', 
            "default-src 'self'; img-src *; style-src *; script-src 'self' http://localhost:4000 http://localhost:6000"
        );
    }
    next();
});

app.use(express.static('public'));

app.get('/api/emails', (req, res) => {
    res.json([
        { id: 1, sender: "Boss@email.com", subject: "Urgent task", body: "Check the documentation." },
        { id: 2, sender: "Worker@email.com", subject: "Corporate party", body: "order us pizza and snacks." }
    ]);
});

app.listen(3000, () => {
    console.log(`[System] Starting ${config.appName} v${version} on Port 3000...`);
});