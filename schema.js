//STEP 2: CREATING SCHEMA.JS FILE TO DEFINE THE SCHEMA
// Define different types of data

//Need to export because we will import it in index.js
//When defining types there are 5 basic scalar types in GraphQL: String, Int, Float, Boolean, and ID.
//You can also define custom types using the type keyword.
//! -- not allowed to be null
export const typeDefs = `#graphql
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
    }
    type Review {
        id: ID!
        rating: Int!
        content: String!
    }
    type Author {
        id: ID!
        name: String!
        verified: Boolean!
    }
    # Not optional: entry points for queries and specify the return types for each query
    # Entry point for the graph - meaning the user can only query from here and then see related data like authors and games
    type Query{
        reviews: [Review]
        review(id: ID!): Review
        games: [Game]
        game(id: ID!): Game
        authors: [Author]
        author(id: ID!): Author
    }

`