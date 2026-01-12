const {
    GraphQLObjectType,
    GraphQLInputObjectType,
    GraphQLList,
    GraphQLInt,
    GraphQLString,
    GraphQLNonNull,
    GraphQLID,
} = require('graphql');

const { Event } = require('../Event/schema')
// const userType = require('./userType')

const User = new GraphQLObjectType({

    name: 'User',
    fields: {

        status: { type: new GraphQLNonNull(GraphQLInt) },
        token: { type: new GraphQLNonNull(GraphQLString) },

        _id: { type: new GraphQLNonNull(GraphQLID) },
        firstname: { type: new GraphQLNonNull(GraphQLString) },
        lastname: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
        _events: { type: new GraphQLList(Event) }

    },

})

const RegisterInput = new GraphQLInputObjectType({
    name: 'RegisterInput',
    fields: {
        firstname: { type: new GraphQLNonNull(GraphQLString) },
        lastname: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
    },
})

const NewAccountData = new GraphQLObjectType({
    name: 'NewAccountData',
    fields: {
        status: { type: new GraphQLNonNull(GraphQLInt) },
        firstname: { type: new GraphQLNonNull(GraphQLString) },
        lastname: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
    },
})

const LoginInput = new GraphQLInputObjectType({
    name: 'LoginInput',
    fields: {
        email: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
    },
})

const EmailFound = new GraphQLObjectType({
    name: 'EmailFound',
    fields: {
        status: { type: new GraphQLNonNull(GraphQLInt) },
        email: { type: GraphQLString },
    },
})

const AuthData = new GraphQLInputObjectType({
    name: 'AuthData',
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        token: { type: new GraphQLNonNull(GraphQLString) },
    },
})

const UpdateData = new GraphQLInputObjectType({
    name: 'UpdateData',
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLString) },
        field: { type: new GraphQLNonNull(GraphQLString) },
        value: { type: new GraphQLNonNull(GraphQLString) },
        arr: { type: new GraphQLNonNull(GraphQLString) },
    },
})

module.exports =  {
    User,
    RegisterInput,
    NewAccountData,
    LoginInput,
    EmailFound,
    AuthData,
    UpdateData,

}