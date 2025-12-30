let mongooese = require('mongoose');


let eventSchema = new mongooese.Schema({
    name: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        default : Date.now,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    }
});

module.exports = mongooese.model('Event', eventSchema);