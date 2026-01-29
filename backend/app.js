// const http = require('http');

// const server = http.createServer((req,res)=>{
//     console.log("server created");
//     res.end("working")
// });
// server.listen(5000,"localhost", ()=>{
//     console.log("server is ranning on 5000")
// })



const express = require("express");
const app = express();
const PORT = 5000;
const data = require('./data')

const mongoose = require("mongoose")
const { mongoUrl } = require("./keys")
const cors = require('cors')
app.use(cors())

require('./models/model')
require('./models/post')
app.use(express.json())
app.use(require("./rootes/auth"))
app.use(require("./rootes/createPost"))

mongoose.connect(mongoUrl)
mongoose.connection.on("connected",()=>{
    console.log("successfully connected to mongo")
})

mongoose.connection.on("error",()=>{
    console.log("not connected to mongo")
})



app.get('/about',(req, res)=>{
    res.json("about page")
})
app.get('/',(req,res)=>{
    res.json(data)
})

app.listen(PORT,()=>{
    console.log("server is ranning on")

})