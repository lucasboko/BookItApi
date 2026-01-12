const {
    GraphQLList,
    GraphQLNonNull,
    GraphQLString,
} = require('graphql');

const eventTypes = require('./schema')

const events = {
    type: new GraphQLList(eventTypes.Event)
}


const event = {
    type : eventTypes.Event,
    args: {
        _id: { type: new GraphQLNonNull(GraphQLString) },
    }
}


module.exports = {
    events,
    event
}