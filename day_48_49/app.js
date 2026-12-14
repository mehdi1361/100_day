const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.get("/currenttime", function(request, response) {
    response.statusCode = 200;
    response.send(`<h2>${new Date().toISOString()}</h2>`);
});

app.get("/", function(request, response) {
    response.statusCode = 200;
    response.send('<form action="store-user/" method="POST"><label>Your Name</label><input type="text" name="userName"/><button>Submit</button></form>');
});

app.post("/store-user", function (request, response) {
    const userName = request.body.userName;
    console.log("here is the user name: " + userName);
    const filePath =  path.join(__dirname, "data/user.json")
    const currentData = fs.readFileSync(filePath, "utf-8");
    const userData = JSON.parse(currentData);
    userData.push({ name: userName });
    fs.writeFileSync(filePath, JSON.stringify(userData));
    response.statusCode = 200;
    response.send(`<h2>Thanks for submitting your name: ${userName}</h2>`);
});
app.get("/users", function(request, response) {
    const filePath =  path.join(__dirname, "data/user.json")
    const currentData = fs.readFileSync(filePath, "utf-8");
    const userData = JSON.parse(currentData);
    response.statusCode = 200;
    const lstLi = userData.map(user => `<li>${user.name}</li>`).join("");
    console.log("here is the user data: " + lstLi);
    response.send(`<h2>Here are the users: <ul>${lstLi}</ul></h2>`);
});

app.listen(3000);