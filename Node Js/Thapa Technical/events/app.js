//Import EventEmitter class
const EventEmitter = require("events");

//create an instance of EventEmitter
const emitter = new EventEmitter();

//1. Define an event listener (addListener)
emitter.on("greet", () => {
  console.log("Hello, Md Neyaz");
});
//2. Trigger (emit) the "greet" event
emitter.emit("greet");

//You can also pass arguments while emitting
emitter.on("greet1", (aaa, prof, salary) => {
  console.log(
    `Hello, Dear ${aaa} you are ${prof} and your packsage ${salary} month`,
  );
});

// Trigger (emit) the "greet" event
emitter.emit("greet1", "Neyaz", "Full Stack Dev.", 100000);
