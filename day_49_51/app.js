const express = require('express');
const path = require("path");

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get('/', (req, res) => {
    const htmlFilePath = path.join(__dirname, "views", "index.html");
    res.sendFile(htmlFilePath);
});

app.get("/restaurants", function (req, res) {    
    const htmlFilePath = path.join(__dirname, "views", "restaurants.html");
    res.sendFile(htmlFilePath);

});

app.get("/about", function (req, res) {    
    const htmlFilePath = path.join(__dirname, "views", "about.html");
    res.sendFile(htmlFilePath);

});

app.get("/confirm", function (req, res) {    
    const htmlFilePath = path.join(__dirname, "views", "confirm.html");
    res.sendFile(htmlFilePath);

});

app.get("/recommend", function (req, res) {    
    const htmlFilePath = path.join(__dirname, "views", "recommend.html");
    res.sendFile(htmlFilePath);

});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}); 