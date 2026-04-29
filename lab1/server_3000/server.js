const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

const config = JSON.parse(fs.readFileSync('config.json', 'utf8'));
const version = fs.readFileSync('version.txt', 'utf8').trim();

console.log(`[System] Starting ${config.appName} v${version}...`);

if (config.mode === 'mode1') {
    app.use(cors());
}

app.use(express.static('public'));

app.get('/api/emails', (req, res) => {
    res.json([
        { sender: "Boss@email.com", subject: "Urgent task", body: "Check the documentation." },
        { sender: "Worker@email.com", subject: "Hello", body: "Welcome to WebMail!" }
    ]);
});

app.listen(3000, () => console.log('GoodHost listening on http://localhost:3000'));