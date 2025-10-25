const express = require("express");
const router = express.Router();
const category = require("../models/CategoryInventoryModel");
const CategoryController = require ("../controllers/InventoryControllers");

router.get("/",CategoryController.displayAllCategory);
router.post("/",CategoryController.addCategory);
module.exports=router;