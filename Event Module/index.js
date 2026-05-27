const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('scream', (name) => {
    console.log(`Hello ${name}`);
});

myEmitter.emit('scream', 'Rameez');
myEmitter.emit('scream', 'Alice');

myEmitter.on('greet', (name)=> {
    console.log(`Good Morning ${name}`);
})

myEmitter.emit('greet', 'Sairish');