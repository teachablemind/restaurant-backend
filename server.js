require("dotenv").config();

const express =
require("express");

const cors =
require("cors");

const connectDB =
require("./config/db");

connectDB();

const app =
express();

app.use(cors());

app.use(express.json());

app.use(
"/api/foods",
require("./routes/foodRoutes")
);

app.use(
"/api/orders",
require("./routes/orderRoutes")
);

app.use(
"/api/payments",
require("./routes/paymentRoutes")
);

app.get("/",(req,res)=>{

res.send(
"Restaurant API Running"
);

});

const PORT =
process.env.PORT || 5000;

app.listen(PORT,()=>{

console.log(
`Server Running on ${PORT}`
);

});