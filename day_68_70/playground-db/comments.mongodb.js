/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("blog");

// Create a new document in the collection.
// db.getCollection("comments").insertOne({
//     postId: ObjectId('6b2f57b4cacaf972711e3720'),
//     text: "This was really useful 1wwww",
//     title: "i like it!5555"
// });

db.getCollection("comments").insertMany(
    [{
        postId: ObjectId('6b2f57b4cacaf972711e3720'),
        text: "This was really useful 1wwww",
        title: "i like it!5555"
    },
    {
        postId: ObjectId('6b2f57b4cacaf972711e3720'),
        text: "This was really useful 1wwww",
        title: "i like it!5555"
    },
    {
        postId: ObjectId('6b2f57b4cacaf972711e3720'),
        text: "This was really useful 1wwww",
        title: "i like it!5555"
    }]
)