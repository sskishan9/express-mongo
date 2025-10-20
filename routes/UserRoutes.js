const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const userdata = await User.create(req.body);
        res
            .status(201)
            .json({
                message: "Successfully Created Data",
                data: userdata
            })
    }
    catch (error) {
        res
            .status(400)
            .json({
                message: error
            })
    }
})

router.get("/", async (req, res) => {
    try {
        const userdata = await User.find();
        res
            .status(200)
            .json({
                message: "Successfully Fetched Data",
                data: userdata
            })
    }
    catch (error) {
        res
            .status(400)
            .json({
                message: error
            })
    }
})

module.exports=router;