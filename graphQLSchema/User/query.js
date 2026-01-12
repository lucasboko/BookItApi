const {
    GraphQLString,
    GraphQLNonNull,
} = require('graphql');

const userTypes = require('./schema')

const user = {
    type: userTypes.User,
    args: {
        _id: { type: new GraphQLNonNull(GraphQLString) },
    }
}

const emailFound = {
    type: userTypes.EmailFound,
    args: {
        email: { type: new GraphQLNonNull(GraphQLString) },
    }
}

const login = {
    type: userTypes.User,
    args: {
        loginInput: { type: userTypes.LoginInput },
    }
}

const isAuthed = {
    type: userTypes.User,
    args: {
        authInput: { type: userTypes.AuthData },
    }
}


module.exports = {
    emailFound,
    login,
    user,
    isAuthed,
}