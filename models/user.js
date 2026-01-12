const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    
    firstname: String,
    lastname: String,
    email: {
        type: String,
        required: [true, 'User must have a (unique) email'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'User must have a password'],
        unique: true
    },

    _events: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'events'
        }
    ]

}, { timestamps: true })

module.exports = mongoose.model('Users', userSchema)