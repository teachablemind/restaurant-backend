const axios =
require("axios");

exports.verifyPayment =
async(req,res)=>{

try{

const {reference} =
req.params;

const response =
await axios.get(

`https://api.paystack.co/transaction/verify/${reference}`,

{
headers:{
Authorization:
`Bearer ${process.env.PAYSTACK_SECRET}`
}
}

);

res.json(
response.data
);

}catch(error){

res.status(500).json(error);

}

};