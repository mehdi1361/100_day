const path = require("path");
const fs = require("fs");
const uuid = require("uuid");
const dataPath = path.join(__dirname, ".." ,"data", "recommend.json");

function getRestaurantData() {
    const restaurantsData = fs.readFileSync(dataPath);
    const restaurants = JSON.parse(restaurantsData);
    return restaurants;
}

function createRestaurant(restaurant) {
    const restaurants = getRestaurantData();
    const result = {restaurantId: uuid.v4(), ...restaurant};
    restaurants.push(result);
    fs.writeFileSync(dataPath, JSON.stringify(restaurants));
}

function retrieveRestaurant(restaurantId) {
    const restaurants = getRestaurantData();
    const findRestaurant = restaurants.find(x => x.restaurantId === restaurantId);

    return findRestaurant; 
}

module.exports = {
    getRestaurantData, 
    createRestaurant,
    retrieveRestaurant 
};