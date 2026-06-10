const express = require("express");
const app = express();


app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: false}));


app.listen(4800, () => {
    console.log("Connected to Port Practice EJS File");
});


//work

app.get('/prac', (req,res) => {
    const users = [
        {name:"Neyaz",course:"NodeJs Developer", State:"Bihar"},
        {name:"Ekram",course:"Backedn Developer", State:"Mp"},
        {name:"Kamal",course:"Trader", State:"UK"},
    ];

    const items = ["Apple","Ball","Mobile","Bat","Charger"];

    res.render("Practice",{users,items});
});