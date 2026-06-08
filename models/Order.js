const mongoose = require("mongoose");

const OrderSchema =
new mongoose.Schema({

    customerName: String,

    email: String,

    phone: String,

    address: String,

    deliveryType: String,

    paymentReference: String,

    totalAmount: Number,

    orderItems: [

        {
            foodName: String,

            quantity: Number,

            price: Number
        }

    ],

    status: {

        type: String,

        default: "Pending"

    }

},
{
    timestamps:true
});

status: {
    type: String,
    enum: [
        "Pending",
        "Preparing",
        "Ready",
        "Delivered",
        "Cancelled"
    ],
    default: "Pending"
}

module.exports =
mongoose.model(
    "Order",
    OrderSchema
);