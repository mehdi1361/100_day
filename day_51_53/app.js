const express = require('express');
const path = require("path");
const fs = require("fs");
const uuid = require("uuid");

const app = express();
const port = 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render("index");
});

app.get("/restaurants", function (req, res) {
    const restaurantsData = fs.readFileSync(path.join(__dirname, "data", "recommend.json"));
    const restaurants = JSON.parse(restaurantsData);
    res.render("restaurants", { numberOfRestaurants: restaurants.length, restaurants });
});

app.get("/restaurants/:id", function (req, res) {
    const restaurantId = req.params.id;
    res.render("restaurant_detail", {restaurantId});
})

app.get("/about", function (req, res) {
    res.render("about");

});

app.get("/confirm", function (req, res) {
    res.render("confirm");
});

app.get("/recommend", function (req, res) {
    res.render("recommend");
});

app.post("/recommend", function (req, res) {
    const recommendData = fs.readFileSync("data/recommend.json", "utf-8");
    const recommends = JSON.parse(recommendData);
    const data = req.body;
    const result = {restaurantId: uuid.v4(), ...data};
    recommends.push(result);
    fs.writeFileSync("data/recommend.json", JSON.stringify(recommends));
    res.redirect("/confirm");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}); 