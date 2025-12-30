let { postEvent,updateEvent,deleteEvent,getEventById,getEvents } = require('../controllers/events');
const authMiddleware = require('../Middleware/authMiddleware');



let express = require('express');   
let router = express.Router();


router.get('/', getEvents);
router.get('/:id', getEventById);
//login and register routes can be added here as well

router.post('/', authMiddleware, postEvent);
router.put('/:id', authMiddleware, updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);







module.exports = router;