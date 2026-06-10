const express = require('express');
const app = express();

//for request method, these line should be write
app.use(express.json());
app.use(express.urlencoded({extended: false}));
// end here 


app.listen(4800,()=>{
    console.log("Connected to Resquest Method Port");
});



// Requet Properties start 
app.post('/about', (req,res) =>{
    res.send(req.body);
});

app.get('/host', (req,res) => {
    res.send(req.hostname);
});

app.get('/ip', (req,res) =>{
    res.send(req.ip);
});

app.get('/ips', (req,res) =>{
    res.send(req.ips);
});

app.get('/method', (req,res) =>{
    res.send(req.method);
});

app.get('/orignal', (req,res) =>{
    res.send(req.originalUrl);
});

app.get('/path', (req,res) =>{
    res.send(req.path);
});

app.get('/protocol', (req,res) =>{
    res.send(req.protocol);
});

app.get('/secure', (req,res) =>{
    res.send(req.secure);
});

app.get('/route/:userid', (req,res) =>{
    res.send(req.route);
});

//Request Properties End Here


//Request Method Start From Here
app.get('/accept', (req,res) => {
    if(req.accepts('html')){
        res.send("<h1>Hello HTML</h1>");
    }else if(req.accepts('json')){
        res.send({message : 'Hello JSON'});
    }else if(req.accepts('xml')){
        res.send("<message>Hello XML</message>");
    }else{
        res.send("Contenet Type Not Support");
    }
});

app.get('/about1', (req,res) => {
    res.send(req.headers);
});

app.get('/about2', (req,res) => {
    res.send(req.get("Accept"));
});

