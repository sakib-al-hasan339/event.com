let eventSchema = require('../modle/eventSchema');


// Create a new event
let postEvent =  async (req, res) => {
    try {
        let data = new eventSchema(req.body);
        await data.save();
        res.status(201).json({ message: 'Event created successfully', data });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
}
// Get all events
let getEvents = async (req, res) => {
    try {
        let events = await eventSchema.find();
        res.status(200).json({ message: 'Events', events });

    } catch (error) {
        res.status(500).send({ error: error.message });
    }
}   
// Update an event
let updateEvent = async (req, res) => {
    try {
        let { id } = req.params;
        let updatedData = req.body;
        let event = await eventSchema.findByIdAndUpdate(id, updatedData, { new: true });
        res.status(200).json({ message: 'Event updated successfully', event });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
}
// Get event by ID
let getEventById = async (req, res) => {
    try {
        let { id } = req.params;
        let event = await eventSchema.findById(id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.status(200).json({ message: 'Event found', event });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
}      
// Delete an event
let deleteEvent = async (req, res) => {
    try {
        let { id } = req.params;
       let data = await eventSchema.findByIdAndDelete(id);
        res.status(200).json({ message: 'Event deleted successfully',data });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
}


// Exporting all functions
module.exports = {
    postEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    getEvents
};