const EventEmitter = require('events');
const uuid = require('uuid'); // generates a random id

// console.log(uuid.v4());  // has different versions

class Logger extends EventEmitter{
    log(msg){
        this.emit('message', {id : uuid.v4(), msg});
    }
}

module.exports = Logger;