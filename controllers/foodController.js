const Food =
require("../models/Food");

exports.getFoods =
async(req,res)=>{

    const foods =
    await Food.find();

    res.json(foods);

};