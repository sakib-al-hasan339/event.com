let mongooese = require('mongoose');


let server = ()=>{
    try {
        mongooese.connect("mongodb://localhost:27017/Event_Project")
    } catch (error) {
        console.log(error.message);
        
    }
}

module.exports = server;