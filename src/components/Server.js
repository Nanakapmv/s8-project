const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const port = 3000;

// Dummy user for login
const USER = { username: 'admin', password: '1234' };

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public')); // serve frontend files

// Login endpoint
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === USER.username && password === USER.password) {
        res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
    } else {
        res.send('<h3>Invalid credentials. <a href="/">Try again</a></h3>');
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
