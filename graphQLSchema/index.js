const {
    GraphQLSchema,
    GraphQLObjectType,
} = require('graphql');

const userQueries = require('./User/query')
const userMutations = require('./User/mutation')
const eventQueries = require('./Event/query')
const eventMutations = require('./Event/mutation')

const eventResolvers = require('./Event/resolvers')
const userResolvers = require('./User/resolvers')

const schema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: 'Query',
        fields: {
            ...userQueries,
            ...eventQueries
        },
    }),
    mutation: new GraphQLObjectType({
        name: 'Mutation',
        fields: {
            ...userMutations,
            ...eventMutations
        },
    }),
});

const root = {
    ...userResolvers,
    ...eventResolvers,
}

module.exports = {
    schema: schema,
    rootValue: root
}