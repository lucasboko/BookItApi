const {
    GraphQLObjectType,
    GraphQLInputObjectType,
    GraphQLInt,
    GraphQLString,
    GraphQLNonNull,
    GraphQLFloat,
    GraphQLID,
} = require('graphql');


const userDataType = new GraphQLObjectType({
    name: 'userDataType',
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLID) },
        firstname: { type: new GraphQLNonNull(GraphQLString) },
        lastname: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
    }
})

const locationType = new GraphQLObjectType({
    name: 'locationType',
    fields: {
        lat: { type: new GraphQLNonNull(GraphQLFloat) },
        lng: { type: new GraphQLNonNull(GraphQLFloat) },
    },
})

const locationInputType = new GraphQLInputObjectType({
    name: 'locationInputType',
    fields: {
        lat: { type: new GraphQLNonNull(GraphQLFloat) },
        lng: { type: new GraphQLNonNull(GraphQLFloat) },
    },
})

const Event = new GraphQLObjectType({
    name: 'Event',
    fields: {
        status: { type: new GraphQLNonNull(GraphQLInt) },
        token: { type: new GraphQLNonNull(GraphQLString) },

        _id: { type: new GraphQLNonNull(GraphQLID) },
        image: { type: GraphQLString },
        name: { type: new GraphQLNonNull(GraphQLString) },
        description: { type: GraphQLString },
        price: { type: new GraphQLNonNull(GraphQLFloat) },
        tickets: { type: new GraphQLNonNull(GraphQLInt) },
        ticketsSold: { type: GraphQLString },
        arena: { type: new GraphQLNonNull(GraphQLString) },
        location: { type: new GraphQLNonNull(locationType) },
        start_date: { type: new GraphQLNonNull(GraphQLString) },
        end_date: { type: new GraphQLNonNull(GraphQLString) },
        _user: { type: userDataType }
    },
})

const EventInput = new GraphQLInputObjectType({
    name: 'EventInput',
    fields: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        description: { type: GraphQLString },
        image: { type: GraphQLString },
        tickets: { type: new GraphQLNonNull(GraphQLInt) },
        price: { type: new GraphQLNonNull(GraphQLFloat) },
        arena: { type: new GraphQLNonNull(GraphQLString) },
        location: { type : new GraphQLNonNull(locationInputType)},
        start_date: { type: new GraphQLNonNull(GraphQLString) },
        end_date: { type: new GraphQLNonNull(GraphQLString) },

        _user: { type: new GraphQLNonNull(GraphQLString) },
    },
})


const UpdateEventInput = new GraphQLInputObjectType({
    name: 'UpdateEvent',
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLString) },
        field: { type: new GraphQLNonNull(GraphQLString) },
        value: { type: new GraphQLNonNull(GraphQLString) },
        arr: { type: new GraphQLNonNull(GraphQLString) },
    },
})

module.exports = {
    Event,
    EventInput,
    UpdateEventInput
}