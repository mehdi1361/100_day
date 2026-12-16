const express = require("express");
const router = express.Router();
const resData = require("../util/restaurant-data");

router.get("", function (req, res) {
    let order = req.query.order;
    nextOrder = "desc";

    if (order !== "asc" && order !== "desc") {
        order = "asc";
    }

    if (order === "desc") {
        nextOrder = "asc";
    }

    const restaurants = resData.getRestaurantData();
    restaurants.sort(function (resA, resB) {
        return (
            (order === "asc" && resA.name > resB.name) || 
            (order === "desc" && resB.name > resA.name)
        )
        ? 1 
        : -1;
    })
    res.render(
        "restaurants", 
        { 
            numberOfRestaurants: restaurants.length, 
            restaurants, 
            nextOrder
        }
    );
});

router.get("/:id", function (req, res) {
    const restaurantId = req.params.id;
    const findRestaurant = resData.retrieveRestaurant(restaurantId);

    findRestaurant === undefined 
    ? res.status(404).render("404")
    : res.render("restaurant_detail", {findRestaurant});
})

router.post("/", function (req, res) {
    resData.createRestaurant(req.body);
    res.redirect("/confirm");
});

module.exports = router;