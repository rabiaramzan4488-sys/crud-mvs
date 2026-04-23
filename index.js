const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');
const dotenv = require('dotenv');



require ("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5100;
app.use(cors());
app.use(express.json());


// Routes
app.use('/students', studentRoutes);









mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((error) => {
    console.error('Error connecting to MongoDB:' , error);
});



app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`);
});