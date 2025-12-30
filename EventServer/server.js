let express = require('express');
let cors = require('cors');
let dotenv = require('dotenv');
let dbConnect = require('./config/db');
let eventRoutes = require( './router/eventRoutes');
let authRoutes = require( './router/authRoutes');
const cookieParser = require('cookie-parser');

dotenv.config();
let app = express();
app.use(cookieParser());

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

dbConnect();

app.use('/api/event',eventRoutes);
// app.use('/api/auth',authRoutes);
app.use('/api/auth',authRoutes);


let PORT = process.env.PORT || 8010;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
}); 