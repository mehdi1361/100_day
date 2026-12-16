const express = require('express');
const path = require("path");
const defaultRoute = require("./routes/default");
const restaurantRoute = require("./routes/restaurant");

const app = express();
const port = 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use("/", defaultRoute);
app.use("/restaurants", restaurantRoute);

app.use(function (req, res) {
    res.status(404).render("404");
});

app.use(function (error, req, res, next) {
   res.status(500).render("500");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}); 