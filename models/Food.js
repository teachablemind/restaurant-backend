const mongoose = require("mongoose");

const FoodSchema =
new mongoose.Schema({

    name: String,

    description: String,

    category: String,

    image: String,

    price: Number,

    available: {

        type: Boolean,

        default: true

    }

});

module.exports =
mongoose.model(
    "Food",
    FoodSchema
);