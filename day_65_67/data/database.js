const mongodb = require("mongodb");
const mongoClient = mongodb.MongoClient;

let database;

async function connect () {
    const client =  await mongoClient.connect("mongodb://localhost:27017");
    database = client.db("blog");
}

function getDb() {
    if (!database) {
        throw { message: "Database connection not established!"};
    }
    return database;
}

module.exports = {
    connectToDatabase: connect, 
    getDb
}