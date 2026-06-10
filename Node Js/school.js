const express = require('express');
const app = express();

// // Data Base Connection
const mongoose = require('mongoose');
const School = require("./models/school"); // add model
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/schoolDB')
.then(() => console.log("DataBase Connected"))
.catch(err => console.log(err));

//Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));//accept form data


//Routes

app.get('/home', (req,res) =>{
    res.render("school-home-page");
});

app.post('/submit',async (req,res) =>{
    await School.create(req.body);
    res.redirect('list');
});


app.get('/list',async (req,res) => {
    const aaa = await School.find();
    res.render("school-list",{bbb : aaa});
});


app.get('/edit/:id', async(req,res) => {
    const data = await School.findById(req.params.id);
    res.render("school-edit-page",{student : data});
});

app.post('/update/:id', async(req,res) => {
    const update = await School.findByIdAndUpdate(req.params.id , req.body);
    res.redirect('/list');
});

app.get('/delete/:id',async (req,res) => {
    await School.findByIdAndDelete(req.params.id);
    res.redirect('/list' );
});




//SERVER
app.listen(3000 , () =>{
    console.log("Connected to School port 3000");
})

