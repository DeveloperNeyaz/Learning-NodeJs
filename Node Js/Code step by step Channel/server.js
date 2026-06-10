const http = require("http");

http.createServer((req,res) => {
    res.write("<h1>This is NodeJs Series<br></h1>");
    res.end("Hello How Are You");
}).listen(4800);


