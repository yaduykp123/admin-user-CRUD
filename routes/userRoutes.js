const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const multer = require('multer');

// Multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// CREATE USER
router.post('/users', auth, upload.single('photo'), async (req, res) => {
    try {
        const { name, email, username } = req.body;

        const user = new User({
            name,
            email,
            username,
            photo: req.file ? req.file.path : null
        });

        await user.save();
        res.json(user);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET ALL USERS
router.get('/users', auth, async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// GET SINGLE USER
router.get('/users/:id', auth, async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
});

// UPDATE USER
router.put('/users/:id', auth, upload.single('photo'), async (req, res) => {
    try {
        const updatedData = {
            ...req.body
        };

        if (req.file) {
            updatedData.photo = req.file.path;
        }

        const user = await User.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        res.json(user);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE USER
router.delete('/users/:id', auth, async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
});

module.exports = router;