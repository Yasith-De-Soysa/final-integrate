const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const CategoryInventorySchema = new Schema({
    categoryName:{
        type : String,
        required : true
    },

    description:{
        type : String,
        required  : true
    }
});

module.exports = mongoose.model(
    "CategoryInventoryModel",
    CategoryInventorySchema
)