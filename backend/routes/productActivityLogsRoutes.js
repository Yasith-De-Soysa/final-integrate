const express = require ("express");
const router = express.Router();
const productActivityLog = require ("../models/ProductActivityLog");
const productActivityLogController =  require("../controllers/InventoryControllers");

router.get("/",productActivityLogController.getAllLogs);

module.exports = router;