//New Version E6
const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: false})); // for the form submit

app.use(express.static('public')); // for the static file ex-image,style,js etc

app.listen(3000, ()=>{
    console.log("Port Connected to Ejs Template");
});


//Work :- 

app.get('/home', (req,res) => {
    res.send("<h1>Home Page</h1>");
});


app.get('/about', (req,res) => {
    const products = ["Ball","Bat","Mobile"];
    const users = [
        {name:"Neyaz",city:"Darbhanag"},
        {name:"Fraz",city:"Indore"},
        {name:"Asif",city:"Jamshed Pur"},
        {name:"kamal",city:"Uttarakhand"}
    ];

    res.render("about",{
            title:"About Page",
            message:"Welcome To EJS!",
            products, 
            users
    });
});


// FORM SUBMISSION

app.get('/form', (req,res) => {
    res.render("form");
});

app.post('/submit', (req,res) => {
    const { name, course, city } = req.body;
   
    const message = `Hello, ${name} This is Your Course ${course} and You are From ${city}`
    res.send(message);
});


//EJS TEMPLATE PARTIAL 

