const express = require("express");
const app = express();

app.listen(3000, () =>{
    console.log("Connected to Port Request");
});

app.use(express.json());



// TOPIC
app.get('/nnn', (req,res) =>{
    res.send("<h1>Request Topic:-</h1>");
});

// REQUEST

app.post('/about', (req,res) => {
    res.send(req.body);
});


