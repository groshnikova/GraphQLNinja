//STEP 1: MAKING INDEX.JS FILE AND IMPORTING NECESSARY MODULES(ALSO DON'T FORGET TO RUN "npm init -y" AND "npm install apollo-server graphql" IN TERMINAL TO INSTALL NECESSARY PACKAGES)
//ALSO DON'T FORGET TO SET "type": "module" IN PACKAGE.JSON TO USE ES6 MODULES
import { ApolloServer } from '@apollo/server'; //SET UP SERVER AND CONFIGURE IT: Importing main library for Apollo Server. Apollo Server knows how to turn HTTP requests and responses into GraphQL operations and run them in an extensible context with support for plugins and other features.
import { startStandaloneServer } from '@apollo/server/standalone'; //START SERVER TO LISTEN FOR REQUESTS: Importing a helper function to start a standalone server that listens for incoming requests.

//STEP 3: IMPORTING TYPES FROM SCHEMA.JS FILE
import { typeDefs } from './schema.js'; 

//DB IMPORT
import db from './_db.js';

//STEP 4: RESOLVERS for query types 
const resolvers = {
    Query: {
        games(){
            return db.games;
        },
        reviews(){
            return db.reviews;
        },
        authors(){
            return db.authors;
        },
        review(_, args){
            return db.reviews.find(review => review.id === args.id);
        },
        game(_, args){
            return db.games.find(game => game.id === args.id);
        },
        author(_, args){
            return db.authors.find(author => author.id === args.id);
        }
    },
    Game: {
        reviews(parent){
            return db.reviews.filter(review => review.game_id === parent.id);
        }
    },
    Author: {
        reviews(parent){
            return db.reviews.filter(review => review.author_id === parent.id);
        }
    },
    Review: {
        author(parent){
            return db.authors.find(author => author.id === parent.author_id);
        },
        game(parent){
            return db.games.find(game => game.id === parent.game_id);
        }
    } 
}


//STEP 1 CONTINUED
// SERVER SETUP(SCHEMA, RESOLVERS, CONTEXT, PLUGINS, ETC)
// Takes in a configuration object with the following properties:
const server = new ApolloServer({
    //typeDefs: description of datatypes and their relationships in the schema using GraphQL schema language. Schema defines the structure of the data that can be queried or mutated.
    typeDefs,

    //resolvers: functions that determine how we respond to those queries and mutations
    resolvers
});


//START THE SERVER
const { url} = await startStandaloneServer(server, {
    listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);