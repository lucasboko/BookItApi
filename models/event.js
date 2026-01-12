const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
    
    image: {
        type: String,
        required: [true, "Event must have an image"],
        unique: true
    },
    name: {
        type: String,
        required: [true, 'Event must have a  name'],
        unique: true
    },
    description: String,
    price:  {
        type: Number,
        required: [true, 'Event must have a  price'],
    },
    tickets: {
        type: Number,
        required: [true, 'Event must have a number of tickets'],
    },
    ticketsSold:Number,
    arena: {
        type: String,
        required: [true, 'Please provide name of the venue'],
    },
    location: {
        lat: Number,
        lng: Number
    },
    start_date: String,
    end_date: String,
    _user: {
        type: mongoose.Schema.ObjectId,
        ref: 'Users'
    }

}, { timestamps: true })

module.exports = mongoose.model('Events', eventSchema)