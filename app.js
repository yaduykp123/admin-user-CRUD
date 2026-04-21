const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());

// DB CONNECT
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// ROUTES
app.use('/api', require('./routes/authRoutes'));
app.use('/api', require('./routes/userRoutes'));

// STATIC (to view images)
app.use('/uploads', express.static('uploads'));

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});