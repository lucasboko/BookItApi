const eventTypes = require('./schema')

const addEvent = {
    type: eventTypes.Event,
    args: {
        eventInput: { type: eventTypes.EventInput },
    }
}

const updateEvent = {
    type: eventTypes.Event,
    args: {
        updateData: { type: eventTypes.UpdateEventInput },
    }
}


module.exports = {
    addEvent,
    updateEvent,
}