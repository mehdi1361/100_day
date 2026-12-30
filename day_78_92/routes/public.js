const express = require('express');
const router = express.Router();

const publicController = require("../controllers/public");
const { indexController } = publicController;

router.get("/", indexController);

module.exports = router;
