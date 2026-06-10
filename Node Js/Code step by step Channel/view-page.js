const http = require('http');
const fs = require('fs');

http.createServer((req,res) =>{
    fs.readFile('views/user.html', 'utf-8',(err,data)=>{
        if(err){
            res.writeHead(500,{"content-type":'text/plain'});
            res.writable('Internal Server Error'); 
            res.end();
            
        }
        res.writeHead(200,{"content-type" : "text/html"});
        res.write(data);
        res.end();
        
    });

}).listen(3200, () => {
    console.log("Connected to 3200 ViewJs")
});