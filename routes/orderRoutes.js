const express =
require("express");

const router =
express.Router();

const {

createOrder

} = require(
"../controllers/orderController"
);

router.post(
"/create",
createOrder
);

router.patch(
    "/:id/status",
    updateOrderStatus
);

module.exports = router;