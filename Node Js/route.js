const express = require('express');
const app = express();

app.listen(3200, () => {
    console.log("Connected to Port 3200 RouteJs");
})


// ROUTES START HERE +++++++ 
    app.get('/', (req,res) => {
      res.send("<h1>Welcome To Route Lec</h1>")
    });

    app.get('/about', (req,res) => {
      res.send("<h1>About Page</h1>")
    });

    app.get('/gallery', (req,res) => {
      res.send("<h1>Gallery Page</h1>")
    })

    //Nested Routes
    app.get('/about/user',(req,res) => {
      res.send("<h1>User Page</h1>")
    });


    // Route Parameters
    app.get('/user/:userid/book/:bookid',(req,res) =>{
      res.send(req.params)
    })


    //Query Parameters
    app.get('/search', (req,res) => {
      res.send(req.query)
    });

    app.get('/search1', (req,res) => {
      const name = req.query.name
      const age = req.query.age
      res.send(`Search result for man :- ${name}, age : ${age}`)
    })
//ROUTES END HERE ++++++


