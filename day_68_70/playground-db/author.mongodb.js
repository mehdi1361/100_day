/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("blog");

// Find a document in a collection.
db.getCollection("authors").insertMany([
    {
        name: 'mehdi mousavi',
        email: 'mhd.mosavi@gmail.com'
    },
    {
        name: 'karen mousavi',
        email: 'karen.mosavi@gmail.com'
    },
    {
        name: 'niloo mousavi',
        email: 'niloo.mosavi@gmail.com'
    }
]);
