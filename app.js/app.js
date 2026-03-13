const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h2>Welcome</h2>
        <p>Please enter your name to receive a greeting.</p>
        <form action="/submit-name" method="POST">
            <input type="text" name="userName" placeholder="Enter your name" required>
            <button type="submit">Get Greeting</button>
        </form>
    `);
});

app.post('/submit-name', (req, res) => {
    const submittedName = req.body.userName; 
    res.redirect('/greeting?name=' + encodeURIComponent(submittedName));
});

app.get('/greeting', (req, res) => {
    const finalName = req.query.name; 
    res.send(`
        <h2>Hello, ${finalName}!</h2>
        <br>
        <br>
        <a href="/">Go Back</a>
    `);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});