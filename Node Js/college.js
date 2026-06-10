const express = require("express");
const app = express();

//Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true})); //accept form data

//DataBase Connection

const mongoose = require('mongoose');
const College = require("./models/college"); //model
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/collegeDataBase')
.then(() => console.log("DataBase Connected For College Attendance"));

//ROUTES
app.get('/college-home-page', (req,res) => {
    res.render("college/college-home-page");
});


app.post('/submit-college',async (req,res) => {
    await College.create(req.body);
    res.redirect('college-list');
})

app.get('/college-list',async (req,res) => {
    const attendance = await College.find();
    res.render("college/college-list-page", {today : attendance});
});

app.get('/change/:id', async(req,res) =>{
    const change = await College.findById(req.params.id);
    res.render("college/college-edit-page", {edit : change});
})

app.post('/update/:id',async (req,res) => {
    const update = await College.findByIdAndUpdate(req.params.id,
        req.body);
    res.redirect('/college-list');
});

app.get('/delete/:id', async(req,res) => {
    await College.findByIdAndDelete(req.params.id);
    res.redirect('/college-list');
});









//SERVER
app.listen(4800, () => {
    console.log("Connected to port 4800 College");
});