const http = require("http");


const age = 30;
http.createServer((req,res) => {
    res.setHeader("Content-Type","text/html"); // It is for html
    res.write(`
        <html>
        <head>
        <title>Response</title>
        </head>
        <body>
        <h1>Hello Neyaz, How are You</h1>
        <h2>${age}</h2>
        <h2>`+new Date+`</h2>
        </body>
        </html>
        `);
    res.end();
}).listen(4800);