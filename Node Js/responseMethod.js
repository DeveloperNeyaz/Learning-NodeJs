const express = require('express');
const app = express();

app.set("view engine", "ejs"); // this is for html file

app.listen(3200, () =>{
    console.log("Port Connected to Response Method");
})


//Response Start From Here
app.get('/resp', (req,res) =>{
  res.send({
    name: "Md Neyaz",
    age:22,
  })
})

app.get('/arry', (req,res) =>{
  res.send(['Apple','Banana','Mango'])
})

//JSON METHOD
app.get('/jason', (req,res) =>{
const users = [
  {id:1,name:"Kamal"},
  {id:2,name:"Akshay"}
]
  res.json(users);
});


//REDIRECT
app.get('/about', (req,res) => {
  console.log("It hit or not");
  res.redirect('/user');
});

app.get('/user', (req,res) => {
  res.send("<h1>User Page After Redirect</h1>");
});

//RENDER

app.get('/ren',(req,res) => {
  res.render('user');
})

//DOWNLOAD method use for download any file

app.get('/download', (req,res) => {
  res.download('./Files/Answer Sheet.pdf', 'Answer Sheet.pdf');
});

//SEND FILE

app.get('/send' , (req,res) => {
  res.sendFile(__dirname + '/Files/Answer Sheet.pdf');
});

//END Method

app.get('/end', (req,res) => {
  res.write('This Is Testing');
  res.end();
});

//SEND STATUS

app.get('/error', (req,res) => {
  res.sendStatus(404);
});

app.get('/error1', (req,res) => {
  res.status(200).send("Hello");
});

//HEADER SEND

app.get('/check', (req,res) => {
  console.log(res.headersSent);
  res.send("Response has Send");
  console.log(res.headersSent);
});


//SET & GET

app.get('/check1', (req,res) => {
  res.send('custom-header', 'Heloo 111');
  console.log(res.get('custom-header'));
  res.send("Header Set");
});