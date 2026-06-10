//Import EventEmitter class
const EventEmitter = require("events");

//create an instance of EventEmitter
const emitter = new EventEmitter();

const eventCounts = {
  "user-login": 0,
  "user-purchase": 0,
  "profile-update": 0,
  "user-logout": 0,
};

//Event Listener
emitter.on("user-login", (userName) => {
  eventCounts["user-login"]++;
  console.log(`${userName} logied in!`);
});

emitter.on("user-purchase", (userName, item) => {
  eventCounts["user-purchase"]++;
  console.log(`${userName} purchased ${item}`);
});

emitter.on("profile-update", (userName, field) => {
  eventCounts["profile-update"]++;
  console.log(`${userName} updated ${field}`);
});

emitter.on("user-logout", (userName) => {
  eventCounts["user-logout"]++;
  console.log(`${userName} logged Out!`);
});

emitter.on("summary", () => {
  console.log(eventCounts);
});

//Emit events
emitter.emit("user-login", "Neyaz");
emitter.emit("user-purchase", "Neyaz", "Laptop");
// emitter.emit("profile-update", "Thapa", "email");
// emitter.emit("user-logout", "Thapa");

//Show the summry
emitter.emit("summary");
