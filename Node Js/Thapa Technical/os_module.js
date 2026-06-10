const os = require("os");

//1 Get the os platform and user information
console.log("Platform :", os.platform());
console.log("User :", os.userInfo());

//2 Get the CPU Architecture
console.log("Cpu Architecture :", os.arch());

//3 Get Free System Memory
console.log("Free Memory :", os.freemem(), "bytes");

//4 Get Total System Memory
console.log("Total Memory :", os.totalmem(), "bytes");

//5 Get System Uptime
console.log("System Uptime :", os.uptime(), "seconds");

//6 Get Home Directory
console.log("Home Directory :", os.homedir());

//7 Get Host Name
console.log("Host Name :", os.hostname());

//8 Get Network Interface
console.log("Network Interface :", os.networkInterfaces());

//9 Get Cpu Information
console.log("Cpu Information :", os.cpus());

//10 Get Temporary Directory
console.log("Temporary Directory :", os.tmpdir());

//11 Get Operating System Name
console.log("Operating System :", os.type());
