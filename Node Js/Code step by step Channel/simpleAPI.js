const http = require("http");

const userData = [{
    name : "Md Neyaz",
    age : 22,
    email : "neyaz123@gamil.com",
    },
    {
    name : "Zeeshan",
    age :23,
    email :"Zeeshan@gmail.com",
    },
    {
        name : "Ekram",
        age : 25,
        email : "ekram@gmail.com"
    }
];


http.createServer((req,res) => {
    res.setHeader("Content-Type",'application/json');
    res.write(JSON.stringify(userData));
    res.end();
}).listen(3000);