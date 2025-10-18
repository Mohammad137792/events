import gql from 'graphql-tag';

export const typeDefs = gql/* GraphQL */ `
  scalar Date

  type Event {
    id: ID!
    title: String!
    description: String
    date: Date!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    events: [Event!]!
  }

  type Mutation {
    createEvent(title: String!, description: String, date: Date!): Event!
    deleteEvent(id: ID!): Boolean!
  }
`;