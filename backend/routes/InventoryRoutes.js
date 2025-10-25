const express = require("express");
const router = express.Router();
const product = require("../models/InventoryModel");
const InventoryController = require("../controllers/InventoryControllers");

router.get("/search",InventoryController.searchProduct);
router.get("/",InventoryController.getAllProducts);
router.get("/category",InventoryController.getProductsByCategory);
router.get("/quantity",InventoryController.getProductsByQuantity);
router.get("filter",InventoryController.getFilteredProducts);
router.post("/",InventoryController.addProducts);
router.get("/:id",InventoryController.getById);
router.put("/:id",InventoryController.updateProduct);
router.delete("/:id",InventoryController.deleteProduct);
module.exports=router;