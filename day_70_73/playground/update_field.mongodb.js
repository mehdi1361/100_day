/* global use */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("auth-demo");
db.getCollection("users").updateOne({ email: "mhd.mosavi@gmail.com"}, {$set : {isAdmin: true}});



