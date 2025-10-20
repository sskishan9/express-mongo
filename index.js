const express = require('express');
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userrouter = require("./routes/UserRoutes");
dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URL,{
    useUnifiedTopology:true,
    useNewUrlParser:true
})
.then(()=>console.log("Successfully Connected to Database"))
.catch((err)=>console.log(`Error in Connecting Database:${err}`))

app.use("/users",userrouter);

app.get('/',(req,res)=>{
    res.send("Express Mongo Connection");
})

app.listen(port,()=>{
    console.log(`Server Started running on PORT:${port}`)
})